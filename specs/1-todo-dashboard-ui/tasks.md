# Implementation Tasks: Professional Todo Dashboard UI

## Feature Overview
Build a Next.js 15 dashboard featuring responsive layouts, optimistic state management, and strict multi-tenant security isolation.

## Execution Strategy
- **Phase 1-2**: Foundational scaffolding and core UI layout.
- **Phase 3-4**: Data logic integration and progressive feature delivery.
- **Phase 5**: Audit and Synchronization.

---

## Phase 1: Foundation & Scaffolding
**Goal**: Initialize the project structure and core utility libraries.

- [ ] T001 Initialize Shadcn/ui primitives (button, input, card, dialog, badge, checkbox, skeleton, sonner)
- [ ] T002 Setup directory structure in `/frontend/src`: `/components/ui`, `/components/features`, `/hooks`, `/types`
- [ ] T003 [P] Configure `src/providers/QueryClientProvider.tsx` for TanStack Query server state management
- [ ] T004 [P] Implement `src/lib/api.ts` fetch wrapper with JWT Authorization header injection

## Phase 2: Core UI & Layout
**Goal**: Construct the responsive shell and basic presentation components.

- [ ] T005 [P] Create `src/components/shared/MainLayout.tsx` with Sidebar and Content area
- [ ] T006 [P] Build `src/components/shared/UserNav.tsx` for profile management and Better Auth logout
- [ ] T007 [P] Develop `src/components/features/TaskSkeleton.tsx` for professional loading states

## Phase 3: Data Integration & Logic [US1: CRUD List]
**Goal**: Bridge the UI to the backend with optimistic state handling.

- [ ] T008 [US1] Create `src/hooks/useTasks.ts` using TanStack Query for `GET /api/tasks`
- [ ] T009 [US1] Build `src/components/features/TaskCard.tsx` implementing the optimistic Toggle Completion logic
- [ ] T010 [US1] Implement `src/components/features/TaskList.tsx` with error handling and empty state illustration
- [ ] T011 [US1] Add Delete Task mutation in `useTasks.ts` with Sonner "Undo" notification support

## Phase 4: Feature Implementation [US2: Organization]
**Goal**: Implement advanced filtering, search, and intelligent task creation.

- [ ] T012 [P] [US2] Build `src/components/features/FilterBar.tsx` including search input and status/priority dropdowns
- [ ] T013 [P] [US2] Create `src/components/features/TaskForm.tsx` (Add/Edit) using Shadcn Dialog/Sheet
- [ ] T014 [US2] Integrate Shadcn Calendar and Popover into `TaskForm.tsx` for Due Date selection

## Phase 5: Protocol Audit & Sync
**Goal**: Finalize and verify system integrity.

- [ ] T015 Call Sync Sentinel to execute `type-sync.md` and generate `src/types/api.ts`
- [ ] T016 Perform comprehensive Folder Isolation Audit: Verify zero file creation outside `/frontend/`

---

## Dependencies
- **T001-T004** are blockers for all subsequent UI/Logic work.
- **T008 (useTasks)** is a blocker for **T009-T011**.
- **T013 (TaskForm)** depends on **T001 (Dialog/Dialog components)**.

## Parallel Execution Opportunities
- T003 and T004 can be executed simultaneously.
- T005, T006, and T007 can be built in parallel once T001 is complete.
- T012 and T013 can be developed independently after Phase 1 completion.
