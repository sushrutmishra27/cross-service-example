// User Service - Main entry point
import express from 'express';
import { getProfile, updateProfile } from './handlers/profile';

const app = express();
app.use(express.json());

const PORT = 3001;

app.get('/profile/:userId', (req, res) => {
  const profile = getProfile(req.params.userId);
  
  if (!profile) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(profile);
});

app.put('/profile/:userId', (req, res) => {
  const profile = updateProfile(req.params.userId, req.body);
  
  if (!profile) {
    return res.status(404).json({ error: 'User not found' });
  }
  
  res.json(profile);
});

app.listen(PORT, () => {
  console.log(`User service running on port ${PORT}`);
});

