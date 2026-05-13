import pool from './database';

const createTables = async () => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // Users table
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        username VARCHAR(50) UNIQUE NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // Algorithm categories
    await client.query(`
      CREATE TABLE IF NOT EXISTS algorithm_categories (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        description TEXT,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // Algorithms metadata
    await client.query(`
      CREATE TABLE IF NOT EXISTS algorithms (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        category_id UUID REFERENCES algorithm_categories(id),
        name VARCHAR(100) NOT NULL,
        slug VARCHAR(100) UNIQUE NOT NULL,
        short_description TEXT,
        long_description TEXT,
        time_complexity_best VARCHAR(50),
        time_complexity_average VARCHAR(50),
        time_complexity_worst VARCHAR(50),
        space_complexity VARCHAR(50),
        difficulty VARCHAR(20) DEFAULT 'medium',
        is_active BOOLEAN DEFAULT true,
        display_order INT DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // Quiz questions
    await client.query(`
      CREATE TABLE IF NOT EXISTS quiz_questions (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        algorithm_id UUID REFERENCES algorithms(id),
        category_id UUID REFERENCES algorithm_categories(id),
        question_text TEXT NOT NULL,
        question_type VARCHAR(20) DEFAULT 'mcq',
        options JSONB NOT NULL DEFAULT '[]',
        correct_answer INT NOT NULL,
        explanation TEXT,
        difficulty VARCHAR(20) DEFAULT 'medium',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // Quiz results
    await client.query(`
      CREATE TABLE IF NOT EXISTS quiz_results (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        algorithm_id UUID REFERENCES algorithms(id),
        category_id UUID REFERENCES algorithm_categories(id),
        score INT NOT NULL,
        total_questions INT NOT NULL,
        time_taken_seconds INT,
        answers JSONB DEFAULT '[]',
        completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    // User algorithm visits (for tracking recently visited)
    await client.query(`
      CREATE TABLE IF NOT EXISTS user_algorithm_visits (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        algorithm_id UUID REFERENCES algorithms(id),
        visited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      );
    `);

    await client.query('COMMIT');
    console.log('All tables created successfully!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Migration failed:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

createTables();
