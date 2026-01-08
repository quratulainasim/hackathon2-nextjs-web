# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Backend (FastAPI)
- **Run Development Server**: `uvicorn main:app --reload --port 8000` (from `backend/`)
- **Install Dependencies**: `pip install -r requirements.txt`
- **Initialize Database**: `python init_db.py`
- **Test Connection**: `python test_conn.py`
- **Generate Token**: `python generate_test_token.py`

### Frontend (Next.js)
- **Run Development Server**: `npm run dev` (from `frontend/`)
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Install Dependencies**: `npm install`

## Architecture & Structure

### High-Level Overview
This is a full-stack application with a **FastAPI** backend and a **Next.js 15 (App Router)** frontend. It follows a **Spec-Driven Development (SDD)** methodology.

### Backend (`/backend`)
- **Framework**: FastAPI with SQLModel (SQLAlchemy + Pydantic).
- **Database**: Neon DB (PostgreSQL) with async operations.
- **Authentication**: Stateless JWT verification (compatible with Better Auth).
- **Isolation**: Strict multi-tenant isolation; all queries must filter by `user_id`.
- **Key Directories**:
  - `api/`: Route handlers and domain controllers.
  - `core/`: Configuration, database session management, and security protocols.
  - `models/`: SQLModel table definitions.
  - `services/`: Business logic, including a "recurrence engine" for tasks.

### Frontend (`/frontend`)
- **Framework**: Next.js 15 App Router with TypeScript.
- **UI Components**: Tailwind CSS + Shadcn UI (Radix UI).
- **Authentication**: Better Auth integration.
- **Data Fetching**: TanStack Query (React Query) with Axios.
- **Database Access**: Kysely (with Neon/Postgres adapters) for direct-from-edge queries if needed.
- **Patterns**: Prefers Server Components; uses Optimistic UI for mutations.

### SDD Process & Tooling
- **Constitution**: Foundational principles in `.specify/memory/constitution.md`.
- **Specs**: Feature requirements in `specs/<feature>/spec.md`.
- **History**: Prompt History Records (PHRs) are stored in `history/prompts/`.
- **Architecture**: Decisions are recorded as ADRs in `history/adr/`.
- **Synchronization**: `Sync Sentinel` agent ensures backend models and frontend types stay in sync.

## Development Workflow
1. **Plan First**: Always create/verify a spec and plan in `specs/` before implementation.
2. **PHR Requirement**: A PHR must be created after every user interaction in the appropriate `history/prompts/` subfolder.
3. **Folder Isolation**: Maintain strict separation between `/backend` and `/frontend`.
