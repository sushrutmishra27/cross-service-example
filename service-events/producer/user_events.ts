// Events Service - User event producer
// This service emits events to the analytics pipeline

import { Event } from '../../common-proto/events';

interface User {
  id: string;
  name: string;
  avatarUrl?: string;
}

// Simulated event bus
const eventBus: Event[] = [];

export function emitUserUpdatedEvent(user: User): void {
  const event: Event = {
    type: 'UserUpdated',
    payload: {
      id: user.id,
      name: user.name,
      // BUG: forgot to include avatar_url
      // avatar_url: user.avatarUrl
    },
    timestamp: new Date(),
    source: 'service-events',
  };

  eventBus.push(event);
  console.log('Event emitted:', JSON.stringify(event, null, 2));
  
  // In a real system, this would publish to Kafka, RabbitMQ, etc.
}

export function getEvents(): Event[] {
  return eventBus;
}

export function clearEvents(): void {
  eventBus.length = 0;
}

