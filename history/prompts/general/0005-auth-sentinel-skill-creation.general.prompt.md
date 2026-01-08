---
id: 5
title: Created Auth-Sentinel Skill File
stage: general
date_iso: 2025-12-31
surface: agent
model: claude-sonnet-4-5-20250929
feature: none
branch: main
user: quratulainasim
command: none
labels: ["auth-sentinel", "security", "JWT", "RLS"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files_yaml:
  - .claude/skills/auth-sentinel.md
tests_yaml: []
---

# Prompt

create Skill Auth-Sentinel
File Path: .claude /skills/auth-sentinel.md Secure every API endpoint using JWT verification to ensure multi-user isolation. Protect Next.js routes via middleware and enforce row-level security (RLS) in the database layer.

# Response

# Skill: Auth-Sentinel

## Objective
Enforce a zero-trust security architecture by implementing JWT-based authentication, Role-Based Access Control (RBAC), and strict multi-tenant data isolation using database Row-Level Security (RLS).

## Trigger
Invoke when adding new endpoints, creating sensitive UI routes, or when the user runs `/sp.auth-secure`.

## Protocol
1. **Backend Hardening**:
   - Delegate to `backend-architect` to implement/verify JWT dependency in `backend/core/auth.py`.
   - Ensure every FastAPI route in `backend/api/` uses `Depends(get_current_user)`.
   - Validate that `SQLModel` queries include `user_id` filters or leverage Neon DB RLS policies.
2. **Frontend Protection**:
   - Delegate to `frontend-artisan` to configure `frontend/middleware.ts` for route guarding.
   - Implement `auth-hook.ts` for client-side session management using JWT stored in HttpOnly cookies.
3. **Database Isolation**:
   - Verify that all tables have a `user_id` column.
   - Execute SQL migrations to enable `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`.
   - Create policies: `CREATE POLICY user_isolation ON table_name USING (user_id = auth.user_id())`.
4. **Edge Case Handling**:
   - If `.env` is missing `JWT_SECRET`, prompt the user to generate one immediately.
   - If a route must be public (e.g., login/register), explicitly document the exception in `security.md`.

## Verification
1. Attempt to access a protected FastAPI endpoint without a valid Bearer token; expect `401 Unauthorized`.
2. Attempt to read another user's data record by ID; expect an empty result or `403 Forbidden`.
3. Verify that Next.js redirects unauthenticated users from `/dashboard` to `/login`.

## Implementation Prompt
> "Activate **Auth-Sentinel**. Deploy the `backend-architect` to audit all FastAPI routes for JWT protection and the `frontend-artisan` to ensure `middleware.ts` guards all private Next.js routes. Finally, verify that Neon DB RLS policies are active for user data isolation. Report any unprotected paths or missing security headers immediately."

# Outcome

Successfully implemented the Auth-Sentinel skill, providing a comprehensive protocol for zero-trust security across the stack.
