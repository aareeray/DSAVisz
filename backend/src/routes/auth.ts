import { Router, Request, Response } from 'express';
import { body } from 'express-validator';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/database';
import { validateRequest } from '../middleware/validate';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// POST /api/auth/register
router.post(
  '/register',
  [
    body('username').trim().isLength({ min: 3, max: 50 }).withMessage('Username must be 3-50 characters'),
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validateRequest,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { username, email, password } = req.body;

      // Check if user exists
      const existing = await pool.query(
        'SELECT id FROM users WHERE email = $1 OR username = $2',
        [email, username]
      );

      if (existing.rows.length > 0) {
        res.status(409).json({ error: 'User with this email or username already exists' });
        return;
      }

      // Hash password
      const salt = await bcrypt.genSalt(12);
      const password_hash = await bcrypt.hash(password, salt);

      // Insert user
      const result = await pool.query(
        'INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email, created_at',
        [username, email, password_hash]
      );

      const user = result.rows[0];
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET || 'default-secret',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      res.status(201).json({ user, token });
    } catch (error) {
      console.error('Register error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// POST /api/auth/login
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required'),
  ],
  validateRequest,
  async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password } = req.body;

      const result = await pool.query(
        'SELECT id, username, email, password_hash, created_at FROM users WHERE email = $1',
        [email]
      );

      if (result.rows.length === 0) {
        res.status(401).json({ error: 'Invalid email or password' });
        return;
      }

      const user = result.rows[0];
      const validPassword = await bcrypt.compare(password, user.password_hash);

      if (!validPassword) {
        res.status(401).json({ error: 'Invalid email or password' });
        return;
      }

      const token = jwt.sign(
        { userId: user.id, email: user.email },
        process.env.JWT_SECRET || 'default-secret',
        { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
      );

      const { password_hash, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, token });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// GET /api/auth/me
router.get('/me', authenticate, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      'SELECT id, username, email, created_at FROM users WHERE id = $1',
      [req.user!.userId]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    res.json({ user: result.rows[0] });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/auth/stats
router.get('/stats', authenticate, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const userId = req.user!.userId;

    // Get quiz stats
    const quizStats = await pool.query(
      `SELECT 
        COUNT(*) as total_quizzes,
        COALESCE(AVG(score::float / total_questions * 100), 0) as avg_score,
        COALESCE(SUM(score), 0) as total_correct,
        COALESCE(SUM(total_questions), 0) as total_answered
      FROM quiz_results WHERE user_id = $1`,
      [userId]
    );

    // Get recent quiz results
    const recentQuizzes = await pool.query(
      `SELECT qr.*, a.name as algorithm_name, a.slug as algorithm_slug, ac.name as category_name
       FROM quiz_results qr
       LEFT JOIN algorithms a ON qr.algorithm_id = a.id
       LEFT JOIN algorithm_categories ac ON qr.category_id = ac.id
       WHERE qr.user_id = $1
       ORDER BY qr.completed_at DESC LIMIT 10`,
      [userId]
    );

    // Get category breakdown
    const categoryStats = await pool.query(
      `SELECT ac.name, ac.slug, COUNT(*) as attempts, AVG(qr.score::float / qr.total_questions * 100) as avg_score
       FROM quiz_results qr
       JOIN algorithm_categories ac ON qr.category_id = ac.id
       WHERE qr.user_id = $1
       GROUP BY ac.name, ac.slug
       ORDER BY attempts DESC`,
      [userId]
    );

    // Get recently visited algorithms
    const recentVisits = await pool.query(
      `SELECT DISTINCT ON (a.id) a.name, a.slug, ac.name as category_name, uav.visited_at
       FROM user_algorithm_visits uav
       JOIN algorithms a ON uav.algorithm_id = a.id
       JOIN algorithm_categories ac ON a.category_id = ac.id
       WHERE uav.user_id = $1
       ORDER BY a.id, uav.visited_at DESC
       LIMIT 5`,
      [userId]
    );

    res.json({
      stats: quizStats.rows[0],
      recentQuizzes: recentQuizzes.rows,
      categoryStats: categoryStats.rows,
      recentVisits: recentVisits.rows,
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
