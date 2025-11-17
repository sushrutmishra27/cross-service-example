// Common event types shared across services

export interface Event {
  type: string;
  payload: Record<string, any>;
  timestamp: Date;
  source: string;
}

export interface UserUpdatedEvent extends Event {
  type: 'UserUpdated';
  payload: {
    id: string;
    name: string;
    avatar_url?: string; // should be included in events
  };
}

