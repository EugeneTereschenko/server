const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

// Allow requests from the Next.js frontend (localhost:3000)
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// ── GET / ───────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running.', endpoints: ['/api/tasks'] });
});

// ── GET /api/tasks ──────────────────────────────────────────────
// Frontend fetches this endpoint; Prisma queries the database and
// returns the rows as JSON — completing the request-response cycle.
app.get('/api/tasks', async (req, res) => {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'asc' },
    });
    res.json(tasks);
  } catch (error) {
    console.error('GET /api/tasks error:', error);
    res.status(500).json({ error: 'Failed to fetch tasks.' });
  }
});

// ── POST /api/tasks ─────────────────────────────────────────────
app.post('/api/tasks', async (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'title is required.' });
  }
  try {
    const task = await prisma.task.create({
      data: { title: title.trim() },
    });
    res.status(201).json(task);
  } catch (error) {
    console.error('POST /api/tasks error:', error);
    res.status(500).json({ error: 'Failed to create task.' });
  }
});

// ── PATCH /api/tasks/:id ────────────────────────────────────────
app.patch('/api/tasks/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { completed } = req.body;
  if (isNaN(id) || typeof completed !== 'boolean') {
    return res.status(400).json({ error: 'Valid id and completed (boolean) are required.' });
  }
  try {
    const task = await prisma.task.update({
      where: { id },
      data: { completed },
    });
    res.json(task);
  } catch (error) {
    console.error('PATCH /api/tasks/:id error:', error);
    res.status(500).json({ error: 'Failed to update task.' });
  }
});

// ── DELETE /api/tasks/:id ───────────────────────────────────────
app.delete('/api/tasks/:id', async (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    return res.status(400).json({ error: 'Valid id is required.' });
  }
  try {
    await prisma.task.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    console.error('DELETE /api/tasks/:id error:', error);
    res.status(500).json({ error: 'Failed to delete task.' });
  }
});

// Gracefully disconnect Prisma when the process exits
process.on('SIGINT', async () => {
  await prisma.$disconnect();
  process.exit(0);
});

app.listen(5000, () => console.log('Backend running on http://localhost:5000'));