---
name: task-logic-protocol
description: Manages task state transitions, optimistic updates, and persistence. Trigger when implementing CRUD actions or recurring task logic.
---

# Task Logic Protocol

## State Management
- **Optimistic Updates**: Apply UI changes immediately before server confirmation to ensure responsiveness.
- **Rollback Strategy**: Implement error handling to revert optimistic updates on failure.
- **State Transitions**: Define valid state flows (e.g., `pending → in-progress → completed`).

## CRUD Operations
1. **Create**: Generate unique IDs client-side, validate required fields, handle duplicate prevention.
2. **Read**: Implement pagination and filtering for large task lists.
3. **Update**: Support partial updates, handle concurrent modifications.
4. **Delete**: Implement soft deletes with restore capability where appropriate.

## Recurring Tasks
- **Scheduling Logic**: Define recurrence patterns (daily, weekly, custom).
- **Instance Generation**: Create new task instances based on completion of previous occurrence.
- **Timezone Handling**: Store and display dates in user's local timezone.

## Data Persistence
- **Local Storage**: Cache task data for offline capability.
- **Sync Strategy**: Implement conflict resolution for offline-to-online sync.
- **Validation**: Ensure data integrity before persistence (required fields, valid dates, etc.).
