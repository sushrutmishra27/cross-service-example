// Analytics Service - Main entry point
import express from 'express';
import { processEvent, getAnalytics } from './consumer/event_processor';

const app = express();
app.use(express.json());

const PORT = 3003;

// Endpoint to receive events (simulated event consumer)
app.post('/events', (req, res) => {
  const event = req.body;
  processEvent(event);
  res.json({ message: 'Event processed' });
});

// Endpoint to query analytics
app.get('/analytics', (req, res) => {
  const userId = req.query.userId as string;
  const analytics = getAnalytics(userId);
  res.json(analytics);
});

app.listen(PORT, () => {
  console.log(`Analytics service running on port ${PORT}`);
});

