// API Gateway - User routes
// This service exposes the user profile endpoint

import { Router, Request, Response } from 'express';
import axios from 'axios';

const router = Router();

const USER_SERVICE_URL = process.env.USER_SERVICE_URL || 'http://localhost:3001';

async function fetchProfile(userId: string): Promise<any> {
  try {
    const response = await axios.get(`${USER_SERVICE_URL}/profile/${userId}`);
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      return null;
    }
    throw error;
  }
}

router.get('/user/profile', async (req: Request, res: Response) => {
  const userId = req.query.userId as string || req.headers['x-user-id'] as string;
  
  if (!userId) {
    return res.status(400).json({ error: 'User ID required' });
  }

  try {
    const profile = await fetchProfile(userId);
    
    if (!profile) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Gateway just passes through the profile
    // If the user service is missing avatar_url, it won't be here either
    res.json(profile);
  } catch (error: any) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

