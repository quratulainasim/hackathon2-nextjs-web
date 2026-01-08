# Research: Backend API Implementation Decisions

## Decision 1: JWT Verification Strategy
**Decision**: Manually verify JWTs using `python-jose` against the `BETTER_AUTH_SECRET`.
**Rationale**: Since Better Auth on the frontend uses a shared secret or public key for signing, the FastAPI backend can verify the authenticity of the `session` or `access_token` cookie/header independently without needing a network call to an auth provider.
**Alternatives considered**:
- Remote verification: Rejected due to extra latency per request.
- Shared database: Rejected to maintain statelessness in the API layer.

## Decision 2: Recurrence Logic Trigger
**Decision**: Application-level trigger inside the `PATCH /api/tasks/{id}` endpoint.
**Rationale**: When a task with a `recurrence_rule` is marked `COMPLETED`, the service layer will calculate the `next_due_date` and insert a new `PENDING` task record in the same transaction.
**Alternatives considered**:
- Background worker (Celery/Temporal): Rejected as over-engineering for simple recurrence; transaction-based insertion is more immediate and reliable for low-complexity rules.

## Decision 3: Database Migrations
**Decision**: Use Alembic for SQLModel.
**Rationale**: Standard tool for SQLAlchemy (which SQLModel wraps). It allows for reversible schema changes and safe Neon DB deployments.
**Alternatives considered**:
- SQLModel `create_all()`: Rejected for production use due to lack of versioning.
