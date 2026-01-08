# FastAPI Backend Integration Guide

## Architecture Overview

This document explains how the Next.js 15 frontend integrates with the FastAPI backend using Better Auth JWT authentication.

### Stack Components

**Frontend:**
- Next.js 15 (App Router)
- Better Auth with JWT plugin
- TanStack Query (React Query)
- Axios for HTTP requests

**Backend:**
- FastAPI
- JWT verification (HS256)
- SQLModel + Neon DB
- Multi-tenant data isolation

### Authentication Flow

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Browser   │         │   Next.js    │         │   FastAPI   │
│             │         │   Frontend   │         │   Backend   │
└──────┬──────┘         └──────┬───────┘         └──────┬──────┘
       │                       │                        │
       │  1. User logs in      │                        │
       ├──────────────────────>│                        │
       │                       │                        │
       │  2. Better Auth       │                        │
       │     creates session   │                        │
       │     & JWT token       │                        │
       │<──────────────────────┤                        │
       │                       │                        │
       │  3. API request       │                        │
       ├──────────────────────>│                        │
       │                       │                        │
       │                       │  4. Axios interceptor  │
       │                       │     attaches JWT       │
       │                       │     as Bearer token    │
       │                       ├───────────────────────>│
       │                       │                        │
       │                       │  5. FastAPI verifies   │
       │                       │     JWT signature      │
       │                       │     using HS256        │
       │                       │                        │
       │                       │  6. Returns data       │
       │                       │<───────────────────────┤
       │  7. UI updates        │                        │
       │<──────────────────────┤                        │
```

## Core Components

### 1. Axios Client (`frontend/src/lib/api.ts`)

The centralized API client that:
- Automatically attaches JWT tokens to all requests
- Handles authentication errors gracefully
- Works in both Server and Client Components

**Key Features:**
```typescript
// Base URL from environment variable
baseURL: process.env.NEXT_PUBLIC_API_URL + '/api/v1'

// Request interceptor: Attach JWT token
api.interceptors.request.use(async (config) => {
  const tokenResponse = await authClient.token();
  if (tokenResponse.data?.token) {
    config.headers.Authorization = `Bearer ${tokenResponse.data.token}`;
  }
  return config;
});

// Response interceptor: Handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Don't force logout - let components handle it
    }
    return Promise.reject(error);
  }
);
```

### 2. React Hook (`frontend/src/hooks/useTasks.ts`)

A TanStack Query hook that provides:
- Automatic data fetching with caching
- Optimistic UI updates
- Search and filter support
- CRUD operations

**Usage Example:**
```typescript
const { tasks, isLoading, error, createAction, toggleAction, deleteAction } = useTasks(searchQuery, statusFilter);

// Create a task
createAction({
  title: "New Task",
  description: "Task description",
  priority: 2
});

// Toggle completion status
toggleAction(taskId, true);

// Delete a task
deleteAction(taskId);
```

### 3. Task List Component (`frontend/src/components/features/TaskList.tsx`)

A client component that:
- Displays tasks with loading states
- Handles authentication errors gracefully
- Shows user-friendly error messages

## Environment Variables

### Frontend (`.env.local`)

```bash
# Backend API base URL
NEXT_PUBLIC_API_URL=http://localhost:8000

# Better Auth secret (must match backend)
BETTER_AUTH_SECRET=iSZSRozz8nrF/CGNKvq/33xsHpJo87UamzebJtmhMrM=

# Database connection
DATABASE_URL=postgresql://...

# Frontend URL
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Backend (`.env`)

```bash
# Database connection (async driver)
DATABASE_URL=postgresql+asyncpg://...

# Better Auth secret (must match frontend)
BETTER_AUTH_SECRET=iSZSRozz8nrF/CGNKvq/33xsHpJo87UamzebJtmhMrM=

# JWT algorithm
ALGORITHM=HS256

# Token expiration
ACCESS_TOKEN_EXPIRE_MINUTES=10080
```

## Why This Integration Works

### 1. Symmetric JWT Signing (HS256)

Better Auth's JWT plugin uses **HS256** (symmetric signing) by default:
- Frontend signs JWTs with `BETTER_AUTH_SECRET`
- Backend verifies JWTs with the same `BETTER_AUTH_SECRET`
- Both sides must use the **exact same secret**

### 2. Stateless Authentication

No session table lookups required:
- JWT contains all necessary user information
- Backend verifies signature cryptographically
- Reduces database load and improves performance

### 3. Automatic Token Attachment

Axios interceptor handles token management:
- Runs before every API request
- Fetches current JWT from Better Auth session
- Attaches as `Authorization: Bearer <token>`
- No manual token management needed

### 4. Graceful Error Handling

401 errors don't force logout:
- Frontend session might still be valid
- Backend might be temporarily unavailable
- Components can show appropriate UI (login prompt, retry, etc.)
- Prevents redirect loops

### 5. Next.js 15 Compatibility

Works in both rendering contexts:
- **Client Components**: Full functionality with hooks
- **Server Components**: Can use api client directly (no hooks)
- SSR-safe: Token attachment only happens in browser

## API Endpoints

### Tasks API

**Base URL:** `http://localhost:8000/api/v1/tasks/`

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/tasks/` | List all tasks | ✅ |
| GET | `/tasks/?search=query` | Search tasks | ✅ |
| GET | `/tasks/?is_completed=true` | Filter by status | ✅ |
| GET | `/tasks/{id}` | Get single task | ✅ |
| POST | `/tasks/` | Create task | ✅ |
| PATCH | `/tasks/{id}` | Update task | ✅ |
| DELETE | `/tasks/{id}` | Delete task | ✅ |

### Request Examples

**Create Task:**
```bash
curl -X POST http://localhost:8000/api/v1/tasks/ \
  -H "Authorization: Bearer <jwt_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Task",
    "description": "Task description",
    "priority": 2,
    "is_completed": false
  }'
```

**Get All Tasks:**
```bash
curl http://localhost:8000/api/v1/tasks/ \
  -H "Authorization: Bearer <jwt_token>"
```

**Search Tasks:**
```bash
curl "http://localhost:8000/api/v1/tasks/?search=important" \
  -H "Authorization: Bearer <jwt_token>"
```

## Security Considerations

### ✅ Secure Practices

1. **No localStorage token storage**: Better Auth manages tokens securely
2. **HTTPS in production**: Always use HTTPS for token transmission
3. **Token expiration**: Tokens expire after 7 days (configurable)
4. **Multi-tenant isolation**: Backend filters all queries by `user_id`
5. **CORS configuration**: Backend only allows specific origins

### ⚠️ Important Notes

1. **Secret Management**:
   - Never commit `.env` files to git
   - Use different secrets for dev/staging/production
   - Rotate secrets periodically

2. **Token Security**:
   - Tokens are transmitted in headers (not URL params)
   - Tokens are only attached in browser context
   - Development logs are disabled in production

3. **Error Handling**:
   - 401 errors are logged but don't force logout
   - Components handle auth state individually
   - Prevents redirect loops

## Troubleshooting

### Issue: 401 Unauthorized Errors

**Symptoms:** API requests return 401 even when logged in

**Solutions:**
1. Verify `BETTER_AUTH_SECRET` matches in both frontend and backend
2. Check that JWT token is being attached (check Network tab)
3. Verify backend is using HS256 algorithm
4. Ensure user is logged in (check Better Auth session)

### Issue: CORS Errors

**Symptoms:** Browser blocks requests with CORS error

**Solutions:**
1. Verify backend CORS middleware allows frontend origin
2. Check that `allow_headers` includes `Authorization`
3. Ensure `NEXT_PUBLIC_API_URL` is correct

### Issue: Token Not Found

**Symptoms:** Axios interceptor can't find JWT token

**Solutions:**
1. Verify Better Auth JWT plugin is enabled
2. Check that user has completed login flow
3. Ensure `authClient.token()` is working
4. Check browser console for errors

## Testing the Integration

### 1. Manual Testing with curl

```bash
# Generate test token
cd backend
python generate_test_token.py

# Test authenticated endpoint
curl -H "Authorization: Bearer <token>" \
  http://localhost:8000/api/v1/tasks/
```

### 2. Frontend Testing

```typescript
// In a Client Component
import { useTasks } from '@/hooks/useTasks';

export default function TestPage() {
  const { tasks, isLoading, error } = useTasks();

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Tasks: {tasks?.length}</h1>
      {tasks?.map(task => (
        <div key={task.id}>{task.title}</div>
      ))}
    </div>
  );
}
```

### 3. Network Inspection

Open browser DevTools → Network tab:
1. Look for requests to `/api/v1/tasks/`
2. Check Request Headers for `Authorization: Bearer ...`
3. Verify response status is 200 (not 401)
4. Inspect response data

## Production Deployment

### Frontend (Vercel/Netlify)

1. Set environment variables:
   ```
   NEXT_PUBLIC_API_URL=https://api.yourdomain.com
   BETTER_AUTH_SECRET=<production_secret>
   DATABASE_URL=<production_db>
   ```

2. Build and deploy:
   ```bash
   npm run build
   npm run start
   ```

### Backend (Railway/Render/AWS)

1. Set environment variables:
   ```
   DATABASE_URL=postgresql+asyncpg://...
   BETTER_AUTH_SECRET=<production_secret>
   ALGORITHM=HS256
   ```

2. Deploy FastAPI:
   ```bash
   uvicorn main:app --host 0.0.0.0 --port 8000
   ```

### Post-Deployment Checklist

- [ ] HTTPS enabled on both frontend and backend
- [ ] CORS configured for production domains
- [ ] Environment variables set correctly
- [ ] Secrets rotated from development values
- [ ] Database migrations applied
- [ ] Health check endpoint responding
- [ ] Authentication flow tested end-to-end

## Summary

This integration provides a **production-ready, secure, and performant** connection between your Next.js frontend and FastAPI backend:

✅ **Automatic JWT token management**
✅ **Optimistic UI updates**
✅ **Graceful error handling**
✅ **Multi-tenant data isolation**
✅ **Next.js 15 App Router compatible**
✅ **Type-safe with TypeScript**
✅ **No token leakage to console/logs**

The architecture follows best practices for modern full-stack applications and scales well for production use.
