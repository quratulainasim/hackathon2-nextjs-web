---
id: 4
title: Created Type-Sync Skill File
stage: general
date_iso: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: quratulainasim
command: none
labels: ["type-sync", "skills", "MASP"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - .claude/skills/type-sync.md
tests_yaml: []
---

# Prompt

create a skill  Type-Sync , File Path: .claude /skills/type-sync.md  Maintain 100% type safety between the FastAPI backend and Next.js frontend by synchronizing data structures.

# Response

# Skill: Type-Sync

## Objective
Maintain 100% type safety between the FastAPI backend and Next.js frontend by synchronizing data structures, ensuring perfectly typed API clients and eliminating runtime interface errors.

## Trigger
Invoke when backend models change, new endpoints are added, or when the user runs `/sp.sync-types`.

## Protocol
1. **Discovery**:
   - Primary: Check if the FastAPI server is running and attempt to fetch `http://localhost:8000/openapi.json`.
   - Fallback: If the server is unreachable, delegate to `backend-architect` to read `backend/models.py` and analyze route definitions in `backend/main.py` or `backend/api/`.
2. **Analysis**:
   - Extract all Pydantic/SQLModel schemas used in request/response bodies.
   - Map Python types to TypeScript:
     - `int/float` → `number`
     - `str` → `string`
     - `bool` → `boolean`
     - `List[T]` → `T[]`
     - `Optional[T]` or `T | None` → `T | undefined` or `T?`
     - `datetime` → `string` (ISO format)
     - `UUID` → `string`
3. **Synchronization**:
   - Delegate to `sync-sentinel` to generate/update `frontend/types/api.ts`.
   - Organize types into clear namespaces (e.g., `interface TaskRead`, `interface TaskCreate`).
   - Add a "DO NOT EDIT" warning header to the generated file.
4. **Integration**:
   - Ensure the generated types are exported.
   - If using a library like `react-query` or `axios`, suggest updating the API client hooks to use the new types.

## Verification
1. Run `tsc --noEmit` in the `frontend` directory to ensure no type errors were introduced.
2. Confirm `frontend/types/api.ts` exists and contains updated interface definitions matching the backend schema.

## Implementation Prompt
> "Activate **Type-Sync**. Deploy the `sync-sentinel` agent to fetch the FastAPI `openapi.json` (fallback to `backend/models.py` if offline). Reconstruct all Pydantic models as TypeScript interfaces in `frontend/types/api.ts`. Ensure `Optional` fields are correctly mapped to optional TS properties and verify that the frontend build remains type-safe."

# Outcome

Successfully implemented the Type-Sync skill using the MASP framework, establishing a robust protocol for cross-stack type safety.
