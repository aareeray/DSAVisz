import { Router, Request, Response } from 'express';
import { body } from 'express-validator';
import pool from '../config/database';
import { authenticate, optionalAuth, AuthenticatedRequest } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';

const router = Router();

// GET /api/quiz/questions - Get quiz questions (optionally filtered)
router.get('/questions', async (req: Request, res: Response): Promise<void> => {
  try {
    const { algorithm, category, difficulty, limit = '10' } = req.query;
    let query = `
      SELECT qq.*, a.name as algorithm_name, a.slug as algorithm_slug
      FROM quiz_questions qq
      LEFT JOIN algorithms a ON qq.algorithm_id = a.id
      WHERE 1=1
    `;
    const params: any[] = [];

    if (algorithm) {
      params.push(algorithm);
      query += ` AND a.slug = $${params.length}`;
    }

    if (category) {
      const catResult = await pool.query('SELECT id FROM algorithm_categories WHERE slug = $1', [category]);
      if (catResult.rows.length > 0) {
        params.push(catResult.rows[0].id);
        query += ` AND qq.category_id = $${params.length}`;
      }
    }

    if (difficulty) {
      params.push(difficulty);
      query += ` AND qq.difficulty = $${params.length}`;
    }

    query += ' ORDER BY RANDOM()';
    params.push(parseInt(limit as string, 10));
    query += ` LIMIT $${params.length}`;

    const result = await pool.query(query, params);

    // Remove correct_answer from response (to prevent cheating)
    const questions = result.rows.map(({ correct_answer, explanation, ...q }) => q);
    res.json({ questions, total: result.rows.length });
  } catch (error) {
    console.error('Get questions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/quiz/submit - Submit quiz answers
router.post(
  '/submit',
  optionalAuth,
  [
    body('answers').isArray().withMessage('Answers must be an array'),
    body('answers.*.questionId').notEmpty().withMessage('Each answer needs a questionId'),
    body('answers.*.selected').isInt({ min: 0 }).withMessage('Selected must be a non-negative integer'),
    body('algorithmSlug').optional().isString(),
    body('categorySlug').optional().isString(),
    body('timeTaken').optional().isInt({ min: 0 }),
  ],
  validateRequest,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { answers, algorithmSlug, categorySlug, timeTaken } = req.body;

      // Get correct answers
      const questionIds = answers.map((a: any) => a.questionId);
      const questionsResult = await pool.query(
        'SELECT id, correct_answer, explanation FROM quiz_questions WHERE id = ANY($1)',
        [questionIds]
      );

      const correctMap = new Map(
        questionsResult.rows.map((q: any) => [q.id, { answer: q.correct_answer, explanation: q.explanation }])
      );

      // Grade answers
      let score = 0;
      const gradedAnswers = answers.map((a: any) => {
        const correct = correctMap.get(a.questionId);
        const isCorrect = correct ? a.selected === correct.answer : false;
        if (isCorrect) score++;
        return {
          questionId: a.questionId,
          selected: a.selected,
          correct: isCorrect,
          correctAnswer: correct?.answer,
          explanation: correct?.explanation,
        };
      });

      // Save result if authenticated
      if (req.user) {
        let algorithmId = null;
        let categoryId = null;

        if (algorithmSlug) {
          const algoResult = await pool.query('SELECT id FROM algorithms WHERE slug = $1', [algorithmSlug]);
          if (algoResult.rows.length > 0) algorithmId = algoResult.rows[0].id;
        }

        if (categorySlug) {
          const catResult = await pool.query('SELECT id FROM algorithm_categories WHERE slug = $1', [categorySlug]);
          if (catResult.rows.length > 0) categoryId = catResult.rows[0].id;
        }

        await pool.query(
          `INSERT INTO quiz_results (user_id, algorithm_id, category_id, score, total_questions, time_taken_seconds, answers)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [req.user.userId, algorithmId, categoryId, score, answers.length, timeTaken || null, JSON.stringify(gradedAnswers)]
        );
      }

      res.json({
        score,
        totalQuestions: answers.length,
        percentage: Math.round((score / answers.length) * 100),
        answers: gradedAnswers,
      });
    } catch (error) {
      console.error('Submit quiz error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// GET /api/quiz/history - Get user's quiz history
router.get('/history', authenticate, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT qr.*, a.name as algorithm_name, a.slug as algorithm_slug, ac.name as category_name
       FROM quiz_results qr
       LEFT JOIN algorithms a ON qr.algorithm_id = a.id
       LEFT JOIN algorithm_categories ac ON qr.category_id = ac.id
       WHERE qr.user_id = $1
       ORDER BY qr.completed_at DESC
       LIMIT 50`,
      [req.user!.userId]
    );

    res.json({ results: result.rows });
  } catch (error) {
    console.error('Get history error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
