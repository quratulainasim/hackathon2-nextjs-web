# API Contract: Tasks API

## Endpoints

### 1. List Tasks
`GET /api/v1/tasks`
- **Params**: `status`, `priority`, `search`, `sort`
- **Success (200)**: `Array<TaskRead>`
- **Error (401)**: Unauthorized

### 2. Create Task
`POST /api/v1/tasks`
- **Body**: `TaskCreate` (title, description, priority, due_date)
- **Success (201)**: `TaskRead`
- **Error (400)**: Validation Failure

### 3. Update Task (Partial)
`PATCH /api/v1/tasks/{id}`
- **Body**: `TaskUpdate` (status, priority, etc.)
- **Success (200)**: `TaskRead`
- **Error (404)**: Not Found

### 4. Delete Task
`DELETE /api/v1/tasks/{id}`
- **Success (204)**: No Content
- **Error (403)**: Permission Denied
