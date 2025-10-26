import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(cors());
app.use(express.json());

// Mock database
let coaches = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    category: 'Fitness',
    rating: 4,
    status: 'active',
    createdAt: new Date().toISOString()
  }
];

// GET all coaches
app.get('/coaches', (req, res) => {
  res.json(coaches);
});

// POST new coach
app.post('/coaches', (req, res) => {
  const newCoach = {
    id: uuidv4(),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  coaches.push(newCoach);
  res.json(newCoach);
});

// PUT update coach
app.put('/coaches/:id', (req, res) => {
  const index = coaches.findIndex(c => c.id === req.params.id);
  if (index !== -1) {
    coaches[index] = { ...coaches[index], ...req.body };
    res.json(coaches[index]);
  } else {
    res.status(404).json({ error: 'Coach not found' });
  }
});

// DELETE coach
app.delete('/coaches/:id', (req, res) => {
  coaches = coaches.filter(c => c.id !== req.params.id);
  res.json({ message: 'Coach deleted' });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Backend running at http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   GET    http://localhost:${PORT}/coaches`);
  console.log(`   POST   http://localhost:${PORT}/coaches`);
  console.log(`   PUT    http://localhost:${PORT}/coaches/:id`);
  console.log(`   DELETE http://localhost:${PORT}/coaches/:id`);
});