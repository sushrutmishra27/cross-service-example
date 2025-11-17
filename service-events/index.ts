// Events Service - Main entry point
import express from 'express';
import { emitUserUpdatedEvent, getEvents } from './producer/user_events';

const app = express();
app.use(express.json());

const PORT = 3002;

// Endpoint to emit user updated event (simulated)
app.post('/events/user-updated', (req, res) => {
  const { id, name, avatarUrl } = req.body;
  
  emitUserUpdatedEvent({ id, name, avatarUrl });
  
  res.json({ message: 'Event emitted' });
});

// Debug endpoint to view events
app.get('/events', (req, res) => {
  res.json(getEvents());
});

app.listen(PORT, () => {
  console.log(`Events service running on port ${PORT}`);
});

