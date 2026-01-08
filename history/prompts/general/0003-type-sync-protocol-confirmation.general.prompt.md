---
id: 3
title: Confirmed Type-Sync Protocol Details
stage: general
date_iso: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: quratulainasim
command: none
labels: ["type-sync", "specification", "confirmation"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml: []
tests_yaml: []
---

# Prompt

# Skill: Type-Sync
## Objective
Maintain 100% type safety between the FastAPI backend and Next.js frontend by synchronizing data structures.

## Protocol
1. **Source of Truth**: The FastAPI `openapi.json` generated from Pydantic models.
2. **Execution**:
   - When requested, Claude Code must fetch the schema from `http://localhost:8000/openapi.json` (or the local development file).
   - Convert Pydantic models (e.g., `TaskRead`, `TaskCreate`) into TypeScript interfaces.
3. **Output**: Write these to `frontend/types/api.ts`.
4. **Validation**: Ensure that `Optional` fields in Python become `?` (optional) in TypeScript.

# Response

I understand the **Type-Sync** skill protocol. I will use the FastAPI `openapi.json` (or `backend/models.py`) as the source of truth to generate and maintain TypeScript interfaces in `frontend/types/api.ts`, ensuring strict type safety and correct optional field mapping.

How would you like to use this skill right now?

# Outcome

Finalized the technical specification for the Type-Sync skill protocol before implementation.
