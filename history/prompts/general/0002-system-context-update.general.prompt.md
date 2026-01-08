---
id: 2
title: System Context and Agent Discovery
stage: general
date_iso: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: quratulainasim
command: agents
labels: ["agents", "context", "discovery"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml: []
tests_yaml: []
---

# Prompt

<command-name>/agents</command-name>
            <command-message>agents</command-message>
            <command-args></command-args><local-command-stdout>Agent changes:
Created agent: sdd-orchestrator
Created agent: backend-architect
Created agent: frontend-artisan
Created agent: sync-sentinel</local-command-stdout>File Path: .claude /skills/type-sync.md # Skill: Type-Sync
## Objective
Maintain 100% type safety between the FastAPI backend and Next.js frontend by synchronizing data structures.

## Protocol
1. **Source of Truth**: The FastAPI `openapi.json` generated from Pydantic models.
2. **Execution**:
   - When requested, Claude Code must fetch the schema from `http://localhost:8000/openapi.json` (or the local development file).
   - Convert Pydantic models (e.g., `TaskRead`, `TaskCreate`) into TypeScript interfaces.
3. **Output**: Write these to `frontend/types/api.ts`.
4. **Validation**: Ensure that `Optional` fields in Python become `?` (optional) in TypeScript.

## Implementation Prompt
"Activate **Type-Sync**. Read the current Pydantic models in `backend/models.py`, cross-reference the FastAPI routes, and update `frontend/types/api.ts` so the frontend has perfect autocomplete for all API responses."

# Response

I've noted the available specialized agents (**sdd-orchestrator**, **backend-architect**, **frontend-artisan**, **sync-sentinel**) and the **Type-Sync** skill protocol.

I am ready to operate within your Spec-Driven Development (SDD) framework. How would you like to proceed?

# Outcome

Synchronized system context regarding active agents and registered the baseline Type-Sync protocol.
