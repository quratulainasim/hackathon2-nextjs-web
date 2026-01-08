# Data Model: Todo Dashboard

## Entities

### Task
| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| id | UUID | Unique identifier | PK |
| user_id | UUID | Owner reference | FK (multi-tenant) |
| title | String | Task summary | Min 3, Max 100 chars |
| description| String | Detailed info | Max 500 chars |
| status | Enum | PENDING, COMPLETED| Default: PENDING |
| priority | Enum | LOW, MEDIUM, HIGH | Default: MEDIUM |
| due_date | DateTime| Completion target | ISO 8601 |
| category | String | Grouping tag | e.g. "Work", "Home" |
| created_at | DateTime| Creation timestamp| Auto-generated |

## Relationships
- **User -> Task**: One-to-Many (One user has many tasks).
- **Task Isolation**: Encforced by `user_id` and RLS.
