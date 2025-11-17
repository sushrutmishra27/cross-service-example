// Notification Service - Main entry point
import express from 'express';
import { handleUserUpdated, getNotifications } from './handlers/user_notifications';
import { UserUpdatedEvent } from '../common-proto/events';

const app = express();
app.use(express.json());

const PORT = 3004;

// Endpoint to receive user updated events
app.post('/events/user-updated', (req, res) => {
  const event = req.body as UserUpdatedEvent;
  handleUserUpdated(event);
  res.json({ message: 'Notification processed' });
});

// Endpoint to get notifications
app.get('/notifications', (req, res) => {
  const userId = req.query.userId as string;
  const notifications = getNotifications(userId);
  res.json(notifications);
});

app.listen(PORT, () => {
  console.log(`Notification service running on port ${PORT}`);
});

