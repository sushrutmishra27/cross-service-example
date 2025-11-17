// User service - Profile handler
// This service handles user profile operations

import { UserProfile } from '../../common-proto/user';

interface User {
  id: string;
  name: string;
  avatarUrl?: string;
  email: string;
}

// Simulated database
const users: User[] = [
  { id: '1', name: 'John Doe', avatarUrl: 'https://example.com/avatar1.jpg', email: 'john@example.com' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
];

export function getProfile(userId: string): UserProfile | null {
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return null;
  }

  // BUG: Missing AvatarURL mapping
  // The schema has avatar_url, but we're not mapping it from user.avatarUrl
  const profile: UserProfile = {
    id: user.id,
    name: user.name,
    // missing: avatar_url: user.avatarUrl
  };

  return profile;
}

export function updateProfile(userId: string, updates: Partial<UserProfile>): UserProfile | null {
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return null;
  }

  // Update user
  if (updates.name) user.name = updates.name;
  if (updates.avatar_url) user.avatarUrl = updates.avatar_url;

  // Return profile (with the same bug)
  return {
    id: user.id,
    name: user.name,
    // missing: avatar_url: user.avatarUrl
  };
}

