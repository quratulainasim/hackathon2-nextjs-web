# Feature Specification: Backend API (Tasks & Auth)

**Feature Branch**: `2-backend-api`
**Created**: 2026-01-01
**Status**: Draft
**Input**: User description: "(Backend Requirements) Target: FastAPI REST API (Stateless & User-Isolated) Primary Goal: Build a secure API that handles Todo CRUD and recurrence logic for the Next.js frontend. Database: Neon Serverless PostgreSQL using SQLModel. Authentication: JWT verification matching the BETTER_AUTH_SECRET. Endpoints: GET /api/tasks: List user tasks (Filtered by user_id). POST /api/tasks: Create task with priority and category. PATCH /api/tasks/{id}: Update status (Trigger recurrence if applicable). DELETE /api/tasks/{id}: Soft or hard delete user-owned tasks. Location: All code must exist strictly inside the /backend folder."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Secure Task Management (Priority: P1)

As a registered user, I want to securely manage my own tasks without seeing or interfering with other users' data.

**Why this priority**: Core value of the application. User data isolation is non-negotiable for security and privacy.

**Independent Test**: Can be fully tested by creating a task with User A and verifying that User B cannot see or modify it via the API.

**Acceptance Scenarios**:

1. **Given** a user is authenticated, **When** they request `GET /api/tasks`, **Then** the system returns only tasks belonging to their `user_id`.
2. **Given** a user is authenticated, **When** they create a task, **Then** the task is persisted with their `user_id` automatically.
3. **Given** a user attempts to access or modify a task ID that belongs to another user, **Then** the system returns a `404 Not Found` or `403 Forbidden` response.

---

### User Story 2 - Task Lifecycle & Recurrence (Priority: P2)

As a productivity-focused user, I want my recurring tasks to automatically renew so that I don't have to manually recreate them.

**Why this priority**: Recurrence is a key feature for high-fidelity task management.

**Independent Test**: Can be tested by marking a recurring task as 'Completed' and checking if a new task instance is generated for the next period.

**Acceptance Scenarios**:

1. **Given** a task with a recurrence rule (e.g., Daily), **When** its status is patched to `COMPLETED`, **Then** the system generates a new task instance based on the recurrence logic.
2. **Given** a task is updated to `COMPLETED`, **When** it has no recurrence rule, **Then** no new task is created.

---

### Edge Cases

- What happens when a user submits a JWT that has expired? (System MUST return 401 Unauthorized)
- How does the system handle rapid PATCH requests for the same task ID? (System MUST handle concurrency or ensure idempotency)
- What if a task update results in a recurrence calculation that falls on a holiday or weekend? (System MUST follow standard recurrence math unless specified otherwise)

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a stateless REST API using FastAPI.
- **FR-002**: System MUST isolate all data access by `user_id` extracted from a verified JWT.
- **FR-003**: System MUST verify JWT signatures using the `BETTER_AUTH_SECRET`.
- **FR-004**: System MUST support CRUD operations (Create, Read, Update, Delete) for tasks.
- **FR-005**: System MUST support task categorization and priority levels (e.g., LOW, MEDIUM, HIGH).
- **FR-006**: System MUST implement recurrence logic triggered upon task completion.
- **FR-007**: System MUST provide standardized JSON responses for success and error paths.

### Key Entities

- **User**: The actor owning the tasks, represented by a unique ID from the auth system.
- **Task**: The primary data unit containing title, description, status, priority, category, and recurrence rules.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: API response time for task listing is under 200ms for 95% of requests.
- **SC-002**: 100% of task access attempts are verified for ownership before data is returned or modified.
- **SC-003**: Recurrence logic accurately generates the next task within 1 second of the original task being marked completed.
- **SC-004**: System successfully handles 50 concurrent requests per second without increasing error rate above 0.1%.
