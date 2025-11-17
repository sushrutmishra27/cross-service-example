// Common UserProfile schema definition
// This is shared across all services

export interface UserProfile {
  id: string;
  name: string;
  avatar_url?: string; // new field - this is where the schema is updated
}

export interface User {
  id: string;
  name: string;
  avatarUrl?: string; // internal representation
  email: string;
  createdAt: Date;
}

