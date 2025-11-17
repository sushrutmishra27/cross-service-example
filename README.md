# Cross-Service Architecture Example

This project demonstrates a microservices architecture with multiple services, repositories, and data flows. It showcases the challenges of maintaining consistency when schema changes propagate across services.

## Architecture Overview

The project consists of 5 services and 1 shared common module:

1. **common-proto** - Shared type definitions (UserProfile schema, Event types)
2. **service-user** - User service handling user profiles
3. **service-events** - Events service publishing to analytics pipeline
4. **service-api-gateway** - API Gateway exposing user endpoints
5. **service-analytics** - Analytics service consuming events
6. **service-notification** - Notification service handling user events

## The Problem Scenario

A developer adds a new field `avatar_url` to the `UserProfile` schema in `common-proto/user.ts`:

```typescript
export interface UserProfile {
  id: string;
  name: string;
  avatar_url?: string; // new field
}
```

However, the change is not fully propagated across all services:

### Bug 1: User Service Handler
In `service-user/handlers/profile.ts`, the `avatar_url` field is not mapped from the internal user object:

```typescript
const profile: UserProfile = {
  id: user.id,
  name: user.name,
  // missing: avatar_url: user.avatarUrl
};
```

### Bug 2: Events Service
In `service-events/producer/user_events.go`, the `avatar_url` is forgotten in the event payload:

```typescript
payload: {
  id: user.id,
  name: user.name,
  // forgot to include avatar_url
}
```

### Bug 3: API Gateway
The gateway in `service-api-gateway/routes/user.ts` just passes through the profile, so if the user service is missing `avatar_url`, it won't be in the API response either.

## Data Flow

```
User Request
    ↓
API Gateway (service-api-gateway)
    ↓
User Service (service-user) → Returns profile (missing avatar_url)
    ↓
Events Service (service-events) → Emits event (missing avatar_url)
    ↓
    ├─→ Analytics Service (service-analytics) → Stores incomplete data
    └─→ Notification Service (service-notification) → Sends incomplete notification
```

## Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies for all services:
```bash
npm run install:all
```

Or install manually in each service:
```bash
cd common-proto && npm install
cd ../service-user && npm install
cd ../service-events && npm install
cd ../service-api-gateway && npm install
cd ../service-analytics && npm install
cd ../service-notification && npm install
```

### Running Services

Open multiple terminal windows and run each service:

**Terminal 1 - User Service:**
```bash
npm run dev:user
# Runs on http://localhost:3001
```

**Terminal 2 - Events Service:**
```bash
npm run dev:events
# Runs on http://localhost:3002
```

**Terminal 3 - API Gateway:**
```bash
npm run dev:gateway
# Runs on http://localhost:3000
```

**Terminal 4 - Analytics Service:**
```bash
npm run dev:analytics
# Runs on http://localhost:3003
```

**Terminal 5 - Notification Service:**
```bash
npm run dev:notification
# Runs on http://localhost:3004
```

## Testing the Bugs

### 1. Test User Profile Endpoint

```bash
# Request profile through API Gateway
curl http://localhost:3000/api/user/profile?userId=1

# Expected: Missing avatar_url in response
# Response: {"id":"1","name":"John Doe"}
```

### 2. Test Event Emission

```bash
# Emit a user updated event
curl -X POST http://localhost:3002/events/user-updated \
  -H "Content-Type: application/json" \
  -d '{"id":"1","name":"John Doe","avatarUrl":"https://example.com/avatar.jpg"}'

# Check events
curl http://localhost:3002/events

# Expected: Event payload missing avatar_url
```

### 3. Test Analytics

```bash
# Process event in analytics
curl -X POST http://localhost:3003/events \
  -H "Content-Type: application/json" \
  -d '{
    "type": "UserUpdated",
    "payload": {"id":"1","name":"John Doe"},
    "timestamp": "2024-01-01T00:00:00Z",
    "source": "service-events"
  }'

# Query analytics
curl http://localhost:3003/analytics?userId=1

# Expected: Analytics data missing avatar_url
```

### 4. Test Notifications

```bash
# Send user updated event to notification service
curl -X POST http://localhost:3004/events/user-updated \
  -H "Content-Type: application/json" \
  -d '{
    "type": "UserUpdated",
    "payload": {"id":"1","name":"John Doe"},
    "timestamp": "2024-01-01T00:00:00Z",
    "source": "service-events"
  }'

# Check notifications
curl http://localhost:3004/notifications?userId=1

# Expected: Notification message doesn't mention avatar
```

## Fixing the Bugs

To fix the issues, you would need to:

1. **Fix User Service**: Update `service-user/handlers/profile.ts` to include `avatar_url` mapping
2. **Fix Events Service**: Update `service-events/producer/user_events.ts` to include `avatar_url` in event payload
3. **Verify Gateway**: Ensure gateway passes through all fields correctly

## Key Takeaways

This example demonstrates:
- How schema changes require updates across multiple services
- The importance of comprehensive testing across service boundaries
- The challenge of maintaining data consistency in distributed systems
- Why contract testing and integration tests are crucial
- The need for clear documentation and change propagation processes

## Project Structure

```
.
├── common-proto/           # Shared type definitions
│   ├── user.ts            # UserProfile schema
│   └── events.ts          # Event type definitions
├── service-user/          # User service
│   ├── handlers/
│   │   └── profile.ts     # Profile handler (BUG: missing avatar_url)
│   └── index.ts
├── service-events/        # Events service
│   ├── producer/
│   │   └── user_events.ts # Event producer (BUG: missing avatar_url)
│   └── index.ts
├── service-api-gateway/   # API Gateway
│   ├── routes/
│   │   └── user.ts        # User routes
│   └── index.ts
├── service-analytics/     # Analytics service
│   ├── consumer/
│   │   └── event_processor.ts
│   └── index.ts
├── service-notification/  # Notification service
│   ├── handlers/
│   │   └── user_notifications.ts
│   └── index.ts
└── README.md
```

# cross-service-example
# cross-service-example
# cross-service-example
# cross-service-example
