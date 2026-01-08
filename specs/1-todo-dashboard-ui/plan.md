# Implementation Plan: Professional Todo Dashboard UI

**Branch**: `main` | **Date**: 2025-12-31 | **Spec**: `specs/1-todo-dashboard-ui/spec.md`
**Input**: Feature specification for a high-fidelity Next.js 15 dashboard.

## Summary
Build a professional, zero-latency dashboard using Next.js 15, Shadcn/ui, and TanStack Query. The plan focuses on foundation (responsive shell), interactivity (optimistic CRUD), and organization (real-time filtering).

## Technical Context
- **Language/Version**: TypeScript / Next.js 15 (App Router)
- **Primary Dependencies**: Shadcn/ui, Lucide React, TanStack Query, Better Auth Client
- **Storage**: FastAPI Backend (SQLModel + Neon PG)
- **Testing**: Playwright (E2E), React Testing Library (Component)
- **Target Platform**: Responsive Web (Mobile/Desktop)
- **Performance Goals**: <100ms UI interaction latency (Optimistic)
- **Constraints**: No direct backend file access; strictly `/frontend` scope.

## Constitution Check
*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- [x] I. Spec-Driven Governance (Spec verified in `specs/1-todo-dashboard-ui/spec.md`)
- [x] II. Agentic Delegation (Tasks assigned to Frontend Artisan; Sync Sentinel for types)
- [x] III. Skill-Integrated Execution (Optimistic-UI, Shadcn-Artisan, Auth-Sentinel referenced)
- [x] IV. Asynchronous Backend & Neon Integrity (API contracts defined for async handling)
- [x] V. Modern Frontend & UX Excellence (Next.js 15 App Router / Server Components selected)

## Project Structure

### Documentation (this feature)
```text
specs/1-todo-dashboard-ui/
├── spec.md                # Requirements
├── plan.md                # This file
├── research.md            # Tech choices & patterns
├── data-model.md          # Frontend entity mapping
├── contracts/
│   └── tasks.openapi.md   # API Endpoint definitions
└── tasks.md               # Implementation tasks (Phase 2 output)
```

### Source Code (repository root)
```text
frontend/
├── src/
│   ├── app/               # Page routes (dashboard, auth, settings)
│   ├── components/
│   │   ├── ui/            # Shadcn primitives
│   │   ├── shared/        # Sidebar, Layout
│   │   └── features/      # TaskList, TaskCard
│   ├── lib/               # api.ts (interceptors), utils
│   ├── hooks/             # useTasks (Mutations), useAuth
│   └── types/             # api.ts (Synced types)
```

## Implementation Phases

### Phase 1: Foundation & The Shell
- Initialize Shadcn components via CLI.
- Construct the `Layout.tsx` with responsive Sidebar.
- Build `lib/api.ts` with JWT interceptors for zero-trust compliance.

### Phase 2: Data Flow & Optimistic CRUD
- Implementation of `useTasks` hooks leveraging TanStack Query.
- Responsive `TaskList` and `TaskCard` implementation.
- Integration of `Optimistic-UI` skill for checkbox toggling and item deletion.

### Phase 3: Organization & Intelligent UI
- `FilterBar` development with real-time browser filtering.
- `TaskDialog` for creation and editing with Shadcn Date Picker.
- Sonner toast implementation for server sync lifecycle events.

**Status**: APPROVED | **Architect**: quratulainasim | **Updated**: 2025-12-31
