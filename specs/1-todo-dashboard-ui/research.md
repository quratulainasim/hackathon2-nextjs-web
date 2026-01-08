# Research & Discovery: Todo Dashboard Frontend

## 1. Technical Stack Implementation
- **Framework**: Next.js 15 (App Router).
- **Styling**: Tailwind CSS + Shadcn/ui.
- **State Management**: TanStack Query (Server State) + React `useOptimistic` (Local State).
- **Authentication**: Better Auth (JWT-based).

## 2. Best Practices & Patterns
### Optimistic UI Implementation
- Use TanStack Query's `onMutate` to snapshot existing state.
- Update the cache immediately with the new data.
- Use `onError` to revert to the cached snapshot if the server returns a failure.
- Trigger `onSettled` to invalidate queries and refetch from source of truth.

### API Bridge (api.ts)
- Create a central `lib/api.ts` utility using `axios` or `fetch` wrapper.
- Intercept all outgoing requests to inject `Authorization: Bearer [TOKEN]`.
- Handle `401 Unauthorized` responses by redirecting to `/login`.

### Directory Isolation (MASP Compliance)
- All frontend logic remains in `/frontend`.
- Use local `types/api.ts` (Sync-Sentinel managed) to prevent cross-folder contamination.

## 3. Decision Log
- **Layout**: Sidebar-based dashboard for desktop; collapsible burger menu for mobile.
- **Data Fetching**: Prefetch task lists in Server Components for initial load speed; Client Components use `useQuery` for refresh/search/filtering.
