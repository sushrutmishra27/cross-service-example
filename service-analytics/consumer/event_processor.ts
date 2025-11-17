// Analytics Service - Event consumer
// This service consumes events from the events pipeline

import { Event, UserUpdatedEvent } from '../../common-proto/events';

interface AnalyticsData {
  userId: string;
  eventType: string;
  properties: Record<string, any>;
  timestamp: Date;
}

const analyticsStore: AnalyticsData[] = [];

export function processEvent(event: Event): void {
  console.log('Processing event:', event.type);

  if (event.type === 'UserUpdated') {
    const userEvent = event as UserUpdatedEvent;
    
    // Store analytics data
    // BUG: If avatar_url is missing from the event, it won't be in analytics either
    const analyticsData: AnalyticsData = {
      userId: userEvent.payload.id,
      eventType: 'UserUpdated',
      properties: {
        name: userEvent.payload.name,
        // avatar_url might be missing if not included in the event
        avatar_url: userEvent.payload.avatar_url,
      },
      timestamp: event.timestamp,
    };

    analyticsStore.push(analyticsData);
    console.log('Analytics data stored:', analyticsData);
  }
}

export function getAnalytics(userId?: string): AnalyticsData[] {
  if (userId) {
    return analyticsStore.filter(a => a.userId === userId);
  }
  return analyticsStore;
}

export function clearAnalytics(): void {
  analyticsStore.length = 0;
}

