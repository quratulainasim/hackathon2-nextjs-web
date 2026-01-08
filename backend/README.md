# TaskFlow AI - Backend

High-performance FastAPI REST API with SQLModel and Neon DB integration.

## Features
- **Stateless Auth**: JWT verification matching Better Auth session tokens.
- **User Isolation**: Every database query is scoped to the authenticated `user_id`.
- **Async First**: Full async/await implementation for database and route handling.
- **Recurrence Engine**: Automatic task renewal for daily/weekly/monthly cycles.

## Quickstart

### Environment Setup
1. `cd backend`
2. `python -m venv venv`
3. `source venv/bin/activate`
4. `pip install -r requirements.txt`

### Local Development
```bash
uvicorn main:app --reload --port 8000
```

## API Documentation
- Swagger UI: [http://localhost:8000/docs](http://localhost:8000/docs)
- Redoc: [http://localhost:8000/redoc](http://localhost:8000/redoc)

## Project Structure
- `core/`: Config, sessions, and security protocol.
- `models/`: SQLModel table and schema definitions.
- `api/`: Route handlers and domain controllers.
- `services/`: Business logic (recurrence, etc.).
