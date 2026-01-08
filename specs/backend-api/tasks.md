# Tasks: Backend API (Tasks & Auth)

**Input**: Design documents from `/specs/backend-api/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions
- **Web app**: `backend/`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [ ] T001 [P] Create `backend/requirements.txt` with fastapi, sqlmodel, psycopg2-binary, python-jose, and uvicorn
- [ ] T002 [P] Create `backend/.env` with placeholders for `DATABASE_URL` and `BETTER_AUTH_SECRET`
- [ ] T003 [P] Setup `backend/core/config.py` for pydantic-settings management

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T004 Setup `backend/core/db.py` with async engine and session generator for Neon
- [ ] T005 [P] Setup `backend/main.py` with FastAPI initialization and CORS middleware
- [ ] T006 [P] Create `backend/api/router.py` to aggregate all domain routes
- [ ] T007 Initialize Alembic in `backend/` for migration management

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - Secure Task Management (Priority: P1) 🎯 MVP

**Goal**: Implement secure, user-isolated CRUD for tasks

**Independent Test**: Create a task with one JWT and verify it cannot be fetched or deleted with another user's JWT.

### Implementation for User Story 1

- [ ] T008 [P] [US1] Implement JWT decoding and verification logic in `backend/core/auth.py`
- [ ] T009 [P] [US1] Create `get_current_user` dependency in `backend/core/auth.py`
- [ ] T010 [P] [US1] Define `Task` model in `backend/models/task.py` with `user_id` field
- [ ] T011 [US1] Implement `GET /api/tasks` endpoint in `backend/api/endpoints/tasks.py` (filters by `user_id`)
- [ ] T012 [US1] Implement `POST /api/tasks` endpoint in `backend/api/endpoints/tasks.py` (auto-assigns `user_id`)
- [ ] T013 [US1] Implement `DELETE /api/tasks/{id}` endpoint in `backend/api/endpoints/tasks.py` (checks ownership)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently.

---

## Phase 4: User Story 2 - Task Lifecycle & Recurrence (Priority: P2)

**Goal**: Implement auto-creation of tasks based on recurrence rules

**Independent Test**: Mark a "DAILY" task as COMPLETED and verify a new PENDING task is created for T+1 day.

### Implementation for User Story 2

- [ ] T014 [P] [US2] Update `Task` model in `backend/models/task.py` to include `recurrence_rule` and `due_date`
- [ ] T015 [US2] Implement `PATCH /api/tasks/{id}` in `backend/api/endpoints/tasks.py` to handle status updates
- [ ] T016 [US2] Implement recurrence calculation service in `backend/services/recurrence.py`
- [ ] T017 [US2] Integrate recurrence trigger into the PATCH logic to auto-insert new task instances

**Checkpoint**: User Story 2 is integrated and functional.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [ ] T018 Soft vs Hard delete audit: Verify task deletion behavior in `backend/api/endpoints/tasks.py`
- [ ] T019 [P] Update `backend/README.md` with final API documentation and instructions
- [ ] T020 Run `quickstart.md` validation to ensure dev setup is flawless
- [ ] T021 [P] Verify FOLDER ISOLATION: Confirm no changes outside `/backend`

---

## Dependencies & Execution Order

### Phase Dependencies
- **Setup (Phase 1)**: No dependencies.
- **Foundational (Phase 2)**: Depends on Phase 1 completion.
- **User Story 1 (Phase 3)**: Depends on Phase 2 completion.
- **User Story 2 (Phase 4)**: Depends on Phase 3 completion (Task model and basic endpoints).

### Parallel Opportunities
- T001, T002, T003 can be done in parallel.
- T005, T006 can be done in parallel.
- T008, T009, T010 can be done in parallel within US1.

---

## Implementation Strategy

### MVP First (User Story 1 Only)
1. Complete Setup and Foundational phases.
2. Complete US1 implementation.
3. Validate secure CRUD against a test database.

### Incremental Delivery
1. Foundation -> Secure CRUD (MVP) -> Recurrence Logic.
