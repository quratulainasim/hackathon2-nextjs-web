<!--
Sync Impact Report:

- Version change: null → 1.0.0
- List of modified principles:
  - [NEW] I. Spec-Driven Governance
  - [NEW] II. Agentic Delegation
  - [NEW] III. Skill-Integrated Execution
  - [NEW] IV. Asynchronous Backend & Neon Integrity
  - [NEW] V. Modern Frontend & UX Excellence
- Added sections:
  - Security & Data Sovereignty
  - Development Workflow
- Templates requiring updates (✅ updated):
  - .specify/memory/constitution.md (✅ updated)
- Follow-up TODOs:
  - Ensure all agents (Orchestrator, backend-architect, etc.) are aware of their specific roles.
-->

# hack-2-web Constitution

## Core Principles

### I. Spec-Driven Governance
Every feature implementation MUST begin with a verified Markdown specification in the `/specs/` directory. No code shall be written without an approved spec and an accompanying implementation plan. Documenting intent before execution is the foundational rule of this project.

### II. Agentic Delegation
Development tasks are systematically distributed among specialized sub-agents to ensure domain expertise:
- **Orchestrator**: Manages high-level planning, sequencing, and cross-domain coordination.
- **Backend Architect**: Owns FastAPI server logic, data modeling, and performance.
- **Frontend Artisan**: Crafts high-fidelity UI/UX using Next.js and Shadcn.
- **Sync Sentinel**: Ensures 100% synchronization and type safety between backend models and frontend types.

### III. Skill-Integrated Execution
Agents MUST consult and adhere to the protocol definitions stored in the `.claudeskills/` folder before executing tasks involving:
- **Type-Sync**: Cross-stack schema matching.
- **Auth-Sentinel**: JWT security and row-level isolation.
- **Optimistic-UI**: Zero-perceived latency interactions.
- **Shadcn-Artisan**: UI component accessibility and design standards.

### IV. Asynchronous Backend & Neon Integrity
The backend MUST utilize FastAPI and SQLModel with Neon DB connection pooling. All database operations MUST be `async`. Every data query MUST explicitly filter by `user_id` to ensure strict multi-tenant isolation; any failure to do so is a critical security breach.

### V. Modern Frontend & UX Excellence
The frontend MUST leverage the Next.js 15 App Router architecture. Functional requirements must favor Server Components by default, reserving Client Components for client-side interactivity. Optimistic-UI patterns MUST be used for Add, Toggle, and Delete actions to maximize perceived speed.

## Security & Data Sovereignty
The system operates on a zero-trust model. User identity is derived exclusively from JWT tokens validated via the `Auth-Sentinel` skill. Row-Level Security (RLS) policies MUST be enforced at the database layer to act as the final gatekeeper for data privacy.

## Development Workflow
Test-Driven Development (TDD) is required for core backend logic. The `Type-Sync` protocol must be triggered after any schema change to maintain frontend stability. Every Pull Request must pass `tsc --noEmit` and all backend health checks before consideration.

## Governance
This constitution supersedes all individual development preferences. Amendments to these principles require a documented proposal and a MINOR version bump. Compliance review is mandatory at every spec and plan checkpoint.

## FOLDER ISOLATION PROTOCOL
- All UI logic, Next.js routing, and Tailwind styling are restricted to `/frontend`.
- All API routes, Pydantic models, and DB logic are restricted to `/backend`.
- If an agent needs to share data types, it must use the `Sync Sentinel` to bridge the gap; it must NOT manually copy files between folders.

**Version**: 1.0.0 | **Ratified**: 2025-12-31 | **Last Amended**: 2025-12-31
