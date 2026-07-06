import express, { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import pool from './db';
import protect from './authMiddleware';

const router = express.Router();

// ── bcrypt helpers ────────────────────────────────────────────────────────────
const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return await bcrypt.compare(password, hash); // Returns true or false
};

// ── Register — saves a new user to the database ───────────────────────────────
router.post('/register', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ message: 'Username and password are required' });
    return;
  }

  try {
    const hashed = await hashPassword(password);
    const result = await pool.query(
      'INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id, username, created_at',
      [username, hashed]
    );
    res.status(201).json({ user: result.rows[0] });
  } catch (err: any) {
    if (err.code === '23505') {
      res.status(409).json({ message: 'Username already taken' });
    } else {
      res.status(500).json({ message: 'Server error' });
    }
  }
});

// ── Login — verifies password and returns a JWT ───────────────────────────────
router.post('/login', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  try {
    const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
    const user = result.rows[0];

    if (!user) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const match = await comparePassword(password, user.password);
    if (!match) {
      res.status(401).json({ message: 'Invalid credentials' });
      return;
    }

    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET as string,
      { expiresIn: '1h' }
    );
    res.json({ token });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
});

// ── Public route ──────────────────────────────────────────────────────────────
router.get('/products', (_req: Request, res: Response) => {
  res.send('Anyone can see these products');
});

// ── Protected route ───────────────────────────────────────────────────────────
router.get('/profile', protect, (req: Request, res: Response) => {
  // req.user is available here because of the middleware
  res.json({
    message: 'Welcome to your private profile!',
    userId: (req as any).user.id,
  });
});

export default router;