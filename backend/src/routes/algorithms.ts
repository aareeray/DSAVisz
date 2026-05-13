import { Router, Request, Response } from 'express';
import pool from '../config/database';
import { optionalAuth, AuthenticatedRequest } from '../middleware/auth';

const router = Router();

// GET /api/algorithms - Get all algorithms grouped by category
router.get('/', async (req: Request, res: Response): Promise<void> => {
  try {
    const { search, category } = req.query;

    let query = `
      SELECT a.*, ac.name as category_name, ac.slug as category_slug
      FROM algorithms a
      JOIN algorithm_categories ac ON a.category_id = ac.id
      WHERE a.is_active = true
    `;
    const params: any[] = [];

    if (search) {
      params.push(`%${search}%`);
      query += ` AND (a.name ILIKE $${params.length} OR a.short_description ILIKE $${params.length})`;
    }

    if (category) {
      params.push(category);
      query += ` AND ac.slug = $${params.length}`;
    }

    query += ' ORDER BY ac.display_order, a.display_order';

    const result = await pool.query(query, params);
    res.json({ algorithms: result.rows });
  } catch (error) {
    console.error('Get algorithms error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/algorithms/categories - Get all categories
router.get('/categories', async (req: Request, res: Response): Promise<void> => {
  try {
    const result = await pool.query(
      `SELECT ac.*, COUNT(a.id) as algorithm_count
       FROM algorithm_categories ac
       LEFT JOIN algorithms a ON a.category_id = ac.id AND a.is_active = true
       GROUP BY ac.id
       ORDER BY ac.display_order`
    );
    res.json({ categories: result.rows });
  } catch (error) {
    console.error('Get categories error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/algorithms/:slug - Get single algorithm
router.get('/:slug', optionalAuth, async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const result = await pool.query(
      `SELECT a.*, ac.name as category_name, ac.slug as category_slug
       FROM algorithms a
       JOIN algorithm_categories ac ON a.category_id = ac.id
       WHERE a.slug = $1 AND a.is_active = true`,
      [slug]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Algorithm not found' });
      return;
    }

    // Track visit if authenticated
    if (req.user) {
      await pool.query(
        'INSERT INTO user_algorithm_visits (user_id, algorithm_id) VALUES ($1, $2)',
        [req.user.userId, result.rows[0].id]
      );
    }

    res.json({ algorithm: result.rows[0] });
  } catch (error) {
    console.error('Get algorithm error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
