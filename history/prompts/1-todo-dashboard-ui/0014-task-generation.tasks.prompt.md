---
id: 14
title: Task Generation for Todo Dashboard
stage: tasks
date_iso: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: todo-dashboard-ui
branch: main
user: quratulainasim
command: /sp.tasks
labels: ["tasks", "backlog", "planning", "SDDI"]
links:
  spec: specs/1-todo-dashboard-ui/spec.md
  ticket: null
  adr: specs/1-todo-dashboard-ui/plan.md
  pr: null
files_yaml:
  - specs/1-todo-dashboard-ui/tasks.md
tests_yaml: []
---

# Prompt

Frontend Implementation (Next.js 15)
Phase 1: Foundation & Scaffolding
[ ] Task 1.1: Initialize Shadcn/ui primitives. Install: button, input, card, dialog, badge, checkbox, skeleton, and sonner.

[ ] Task 1.2: Setup src/lib/api.ts. Create a central fetch wrapper that pulls the Better Auth session and injects the Authorization: Bearer <token> header.

[ ] Task 1.3: Configure src/providers/QueryClientProvider.tsx for TanStack Query to manage server state.

[ ] Task 1.4: Define the basic folder structure: /components/ui, /components/features, /hooks, and /types.

Phase 2: Core UI & Layout (Shadcn-Artisan)
[ ] Task 2.1: Create MainLayout.tsx featuring a responsive sidebar, header, and a main content area.

[ ] Task 2.2: Implement UserNav.tsx for the user profile section (showing avatar and logout button via Better Auth).

[ ] Task 2.3: Build TaskSkeleton.tsx to provide a professional loading state for the list.

Phase 3: Data Integration & Logic (Optimistic-UI)
[ ] Task 3.1: Create the useTasks hook. Use TanStack Query to fetch tasks from GET /api/tasks.

[ ] Task 3.2: Implement the Toggle Completion mutation with optimistic updates (UI changes before the API call finishes).

[ ] Task 3.3: Implement the Delete Task mutation with optimistic updates and a "Undo" toast notification using Sonner.

Phase 4: Feature Implementation (Progressive)
[ ] Task 4.1: Build TaskForm.tsx (Add Task) as a Shadcn Dialog. Include validation for the title.

[ ] Task 4.2: Build FilterBar.tsx including a search input and dropdowns for "Status" and "Priority".

[ ] Task 4.3: Integrate the Shadcn Calendar and Popover for the Due Date picker in the task form.

Phase 5: Protocol Audit & Sync
[ ] Task 5.1: Call the Sync Sentinel to run the type-sync.md protocol and ensure src/types/api.ts is up to date.

[ ] Task 5.2: Perform a final audit to ensure ZERO files were created outside the frontend/ directory.

# Response

I have generated a high-fidelity, immediately executable `tasks.md` file in `specs/1-todo-dashboard-ui/`. The task list is organized into 5 logical phases, using the sequential ID format (T001-T016). I have applied `[P]` markers to identify parallel execution opportunities (e.g., scaffolding and layout components) and `[USx]` labels to anchor implementation tasks to their respective user stories. Each task provides clear file paths and specific actions, ensuring that any specialized agent can execute them with minimal ambiguity.

# Outcome

The feature backlog is defined, prioritized, and ready for autonomous execution by the project's sub-agents.
