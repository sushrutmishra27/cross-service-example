// Notification Service - User notification handler
// This service sends notifications when user data changes

import { UserUpdatedEvent } from '../../common-proto/events';

interface Notification {
  userId: string;
  type: string;
  message: string;
  timestamp: Date;
}

const notifications: Notification[] = [];

export function handleUserUpdated(event: UserUpdatedEvent): void {
  // Send notification about profile update
  // BUG: If avatar_url is missing from event, notification won't mention it
  const notification: Notification = {
    userId: event.payload.id,
    type: 'ProfileUpdated',
    message: `User ${event.payload.name} updated their profile. ${event.payload.avatar_url ? `New avatar: ${event.payload.avatar_url}` : ''}`,
    timestamp: event.timestamp,
  };

  notifications.push(notification);
  console.log('Notification created:', notification);
  
  // In a real system, this would send email, push notification, etc.
}

export function getNotifications(userId?: string): Notification[] {
  if (userId) {
    return notifications.filter(n => n.userId === userId);
  }
  return notifications;
}

export function clearNotifications(): void {
  notifications.length = 0;
}

