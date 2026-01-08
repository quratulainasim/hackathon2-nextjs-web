---
id: 11
title: Establish Agentic Protocol Constitution
stage: constitution
date_iso: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: quratulainasim
command: /sp.constitution
labels: ["constitution", "governance", "standards", "SDD"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - .specify/memory/constitution.md
  - .specify/templates/plan-template.md
tests_yaml: []
---

# Prompt

FULL-STACK PROJECT CONSTITUTION: AGENTIC PROTOCOL

## 1. CORE WORKFLOW & SPEC-DRIVEN GOVERNANCE
- **Spec-First Rule**: No code implementation shall begin without a verified Markdown spec in `/specs/`.
- **Agent Roles**: All work must be performed by the designated sub-agents: Orchestrator (Manager), Backend Architect (Logic), Frontend Artisan (UI), and Sync Sentinel (Integration).
- **Skill Usage**: Agents must consult relevant `.md` files in the `/skills/` folder before executing complex tasks (e.g., Type-Sync, Auth-Sentinel).

## 2. BACKEND & DATABASE STANDARDS (FASTAPI + NEON)
- **Asynchronicity**: All database operations must be `async` using SQLModel and Neon's connection pooling.
- **Statelessness**: The API must remain stateless. User identity is derived exclusively from the JWT token via the `Auth-Sentinel` skill.
- **User Isolation**: Every database query MUST contain a filter for `user_id`. Returning unauthorized data is a critical failure.
- **Data Integrity**: Use Pydantic models for strict request/response validation.

## 3. FRONTEND & UI STANDARDS (NEXT.JS 15 + SHADCN)
- **Modern Architecture**: Utilize Next.js 15 App Router. Use Server Components by default; Client Components are reserved for interactivity.
- **UI Excellence**: All components must be built using `Shadcn/ui` and `Tailwind CSS` following the `Shadcn-Artisan` skill.
- **Speed**: Implement `Optimistic-UI` for all CRUD actions (Add, Toggle, Delete) to ensure zero-perceived latency.
- **Auth Handshake**: All API calls must include the Better Auth JWT in the Authorization header.

# Response

I have performed the `/sp.constitution` workflow to transform the project's governance into the **Agentic Protocol**. This involved:
1.  **Refining .specify/memory/constitution.md**: Replaced all placeholders with concrete principles governing Spec-First development, Agentic Delegation (Orchestrator, backend-architect, frontend-artisan, sync-sentinel), and technology-specific standards (FastAPI, Next.js 15, Neon).
2.  **Synchronizing Templates**: Updated `.specify/templates/plan-template.md` to include mandatory "Constitution Checks" that enforce these new standards during the planning phase.
3.  **Generating Sync Impact Report**: Embedded a versioning and impact summary (v1.0.0) within the constitution file.

# Outcome

The project now has an authoritative and testable set of core principles that mandate high-fidelity, spec-driven execution by specialized sub-agents.
