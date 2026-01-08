# Data Model: Backend API

## Entities

### User (Internal Auth Reference)
Represents the authenticated actor. ID is extracted from JWT.
- `id`: String (Better Auth UUID)

### Task
The core unit of work.
- `id`: UUID or Int (Primary Key)
- `user_id`: String (Foreign Key, Indexed) - **Strict Isolation**
- `title`: String (Required)
- `description`: String (Optional)
- `status`: Enum (PENDING, COMPLETED, CANCELLED)
- `priority`: Enum (LOW, MEDIUM, HIGH)
- `category`: String (Default: "General")
- `recurrence_rule`: String (Optional, e.g., "DAILY", "WEEKLY")
- `due_date`: DateTime (Optional)
- `created_at`: DateTime (Auto)
- `updated_at`: DateTime (Auto)

## Relationships
- A `User` has many `Tasks`.
- A `Task` belongs to one `User`.

## Validation Rules
- `title` must be non-empty and < 255 characters.
- `user_id` must be present for all CRUD operations.
- `status` transitions: Any -> COMPLETED triggers recurrence logic.
