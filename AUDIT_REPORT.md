# Frontend-Backend Connection Audit Report

**Date:** 2026-01-08
**Scope:** Complete audit of frontend (Next.js 15) and backend (FastAPI) integration
**Status:** 🟡 Minor Issues Found - Requires Attention

---

## Executive Summary

The integration is **mostly functional** but has **7 potential issues** that could cause connection problems or runtime errors. Most are minor configuration mismatches, but some could cause authentication failures or data type errors.

**Critical Issues:** 1
**High Priority:** 2
**Medium Priority:** 3
**Low Priority:** 1

---

## 🔴 CRITICAL ISSUES

### 1. Port Mismatch in Better Auth Client Configuration

**File:** `frontend/src/lib/auth-client.ts:7`

**Issue:**
```typescript
baseURL: process.env.NEXT_PUBLIC_APP_URL ?
  process.env.NEXT_PUBLIC_APP_URL + "/api/auth" :
  "http://localhost:3001/api/auth",  // ❌ Wrong port!
```

**Problem:**
- Fallback URL uses port **3001** instead of **3000**
- If `NEXT_PUBLIC_APP_URL` is not set, Better Auth will try to connect to wrong port
- This will cause authentication to fail completely

**Impact:**
- Authentication will fail if environment variable is missing
- Users won't be able to log in
- JWT tokens won't be generated

**Solution:**
```typescript
baseURL: process.env.NEXT_PUBLIC_APP_URL ?
  process.env.NEXT_PUBLIC_APP_URL + "/api/auth" :
  "http://localhost:3000/api/auth",  // ✅ Correct port
```

**Current Status:** `.env.local` has `NEXT_PUBLIC_APP_URL=http://localhost:3000` so this is currently working, but will break if env var is removed.

---

## 🟠 HIGH PRIORITY ISSUES

### 2. Deprecated `datetime.utcnow()` Usage

**Files:**
- `backend/api/endpoints/tasks.py:92`
- `backend/generate_test_token.py:15`
- `backend/generate_test_token.py:20`
- `backend/models/task.py:18-19`

**Issue:**
```python
# ❌ Deprecated in Python 3.12+
datetime.utcnow()
```

**Problem:**
- `datetime.utcnow()` is deprecated and will be removed in future Python versions
- Generates deprecation warnings in logs
- May break in Python 3.13+

**Impact:**
- Deprecation warnings clutter logs
- Future Python versions will raise errors
- Timestamps may have timezone issues

**Solution:**
```python
# ✅ Use timezone-aware datetime
from datetime import datetime, timezone

datetime.now(timezone.utc)
```

**Affected Code:**
```python
# backend/api/endpoints/tasks.py:92
db_obj.due_date or datetime.utcnow()  # ❌

# Should be:
db_obj.due_date or datetime.now(timezone.utc)  # ✅

# backend/models/task.py:18-19
created_at: datetime = Field(default_factory=datetime.utcnow)  # ❌
updated_at: datetime = Field(default_factory=datetime.utcnow)  # ❌

# Should be:
created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))  # ✅
updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))  # ✅
```

---

### 3. Type Mismatch: DateTime Serialization

**Files:**
- `frontend/src/types/task.ts` (dates as strings)
- `backend/models/task.py` (dates as datetime objects)

**Issue:**
Frontend expects dates as ISO strings, backend returns datetime objects.

**Frontend Types:**
```typescript
export interface Task {
  due_date?: string;      // ✅ String
  created_at: string;     // ✅ String
  updated_at: string;     // ✅ String
}
```

**Backend Models:**
```python
class Task(TaskBase, table=True):
    due_date: Optional[datetime] = None      # ⚠️ datetime object
    created_at: datetime = Field(...)        # ⚠️ datetime object
    updated_at: datetime = Field(...)        # ⚠️ datetime object
```

**Problem:**
- FastAPI automatically serializes datetime to ISO strings (this is good!)
- But there's no explicit validation that this happens correctly
- If serialization fails, frontend will receive invalid data

**Current Status:** ✅ **Working** - FastAPI's Pydantic automatically converts datetime to ISO strings in JSON responses.

**Recommendation:** Add explicit date serialization tests to ensure compatibility.

---

## 🟡 MEDIUM PRIORITY ISSUES

### 4. CORS Configuration Redundancy

**Files:**
- `backend/main.py:15-22` (FastAPI CORS middleware)
- `frontend/next.config.js:9-20` (Next.js CORS headers)

**Issue:**
Both frontend and backend configure CORS, which is redundant and could cause conflicts.

**Backend CORS:**
```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

**Frontend CORS:**
```javascript
async headers() {
  return [{
    source: "/api/:path*",
    headers: [
      { key: "Access-Control-Allow-Origin", value: "*" },
      // ...
    ]
  }]
}
```

**Problem:**
- Frontend CORS headers only apply to Next.js API routes (`/api/*`)
- Backend CORS applies to FastAPI routes (`http://localhost:8000/api/v1/*`)
- Frontend CORS config is unnecessary since requests go directly to backend
- Could cause confusion during debugging

**Impact:** Low - Currently working, but adds unnecessary complexity.

**Recommendation:** Remove frontend CORS config since it doesn't affect backend requests.

---

### 5. Missing Error Handling for Token Retrieval

**File:** `frontend/src/lib/api.ts:48-64`

**Issue:**
```typescript
try {
  const tokenResponse = await authClient.token();
  if (tokenResponse.data?.token) {
    config.headers.Authorization = `Bearer ${tokenResponse.data.token}`;
  }
  // ⚠️ No handling for tokenResponse.error
} catch (error) {
  if (process.env.NODE_ENV === 'development') {
    console.error('[API] Failed to retrieve JWT token:', error);
  }
}
```

**Problem:**
- `authClient.token()` can return `{ error: ... }` instead of throwing
- Current code only checks for `tokenResponse.data?.token`
- Doesn't explicitly handle `tokenResponse.error` case
- Silent failures could make debugging difficult

**Impact:**
- Requests proceed without tokens when token retrieval fails
- Backend returns 401, but root cause is unclear
- Difficult to debug authentication issues

**Recommendation:**
```typescript
const tokenResponse = await authClient.token();

if (tokenResponse.error) {
  if (process.env.NODE_ENV === 'development') {
    console.error('[API] Token error:', tokenResponse.error);
  }
  // Optionally: throw error to prevent request
} else if (tokenResponse.data?.token) {
  config.headers.Authorization = `Bearer ${tokenResponse.data.token}`;
}
```

---

### 6. Inconsistent User Creation Logic

**File:** `backend/core/auth.py:83-113`

**Issue:**
```python
async def ensure_user_exists(user_id: str) -> None:
    try:
        # ... create user if doesn't exist
        await session.execute(
            text('''
                INSERT INTO "user" (id, email, "emailVerified", name, "createdAt", "updatedAt")
                VALUES (:id, :email, false, :name, NOW(), NOW())
                ON CONFLICT (id) DO NOTHING
            '''),
            {
                "id": user_id,
                "email": f"user_{user_id[:8]}@example.com",  # ⚠️ Fake email
                "name": "User"  # ⚠️ Generic name
            }
        )
    except Exception as e:
        logger.error(f"[AUTH] Error ensuring user exists: {e}")
        # Continue anyway - this is not critical for auth validation
```

**Problems:**
1. Creates fake email addresses (`user_12345678@example.com`)
2. Uses generic name ("User")
3. Errors are logged but ignored
4. User record might not match Better Auth's user table

**Impact:**
- User data inconsistency between Better Auth and backend
- Duplicate user records possible
- Email conflicts if user_id is truncated similarly

**Recommendation:**
- Fetch real user data from Better Auth session
- Use actual email and name from JWT payload
- Handle conflicts more gracefully

---

## 🟢 LOW PRIORITY ISSUES

### 7. Environment Variable Documentation Mismatch

**Files:**
- `frontend/.env.example`
- `backend/.env`
- `frontend/.env.local`

**Issue:**
Environment variable names and documentation are inconsistent across files.

**Frontend `.env.example`:**
```bash
BETTER_AUTH_SECRET=...
NEXT_PUBLIC_API_URL=...  # ✅ Documented
NEXT_PUBLIC_APP_URL=...  # ✅ Documented
```

**Backend `.env`:**
```bash
BETTER_AUTH_SECRET=...
ALGORITHM=HS256  # ⚠️ Not in frontend
```

**Problem:**
- `ALGORITHM` is backend-only but not clearly documented
- No clear indication which vars are shared vs. environment-specific
- Could cause confusion during deployment

**Recommendation:** Add clear comments indicating which variables must match between frontend/backend.

---

## ✅ VERIFIED WORKING COMPONENTS

### Authentication Flow
- ✅ Better Auth JWT plugin configured correctly
- ✅ JWT tokens use HS256 (symmetric signing)
- ✅ Secrets match between frontend and backend
- ✅ Token attachment via Axios interceptor works
- ✅ Backend JWT verification works (tested with curl)

### API Integration
- ✅ Axios client configured correctly
- ✅ Base URL uses environment variable
- ✅ Request/response interceptors functional
- ✅ TanStack Query integration works
- ✅ Optimistic UI updates implemented

### Type Safety
- ✅ TypeScript types match backend models
- ✅ FastAPI Pydantic models serialize correctly
- ✅ Date serialization works (datetime → ISO string)

### CORS
- ✅ Backend allows frontend origins
- ✅ Authorization header allowed
- ✅ Credentials enabled
- ✅ All HTTP methods allowed

### Database
- ✅ Async SQLModel configured correctly
- ✅ Connection pooling disabled for Neon (correct for serverless)
- ✅ SSL parameters handled correctly
- ✅ Multi-tenant isolation enforced

---

## 🔧 RECOMMENDED FIXES

### Priority 1: Fix Port Mismatch (Critical)

**File:** `frontend/src/lib/auth-client.ts`

```typescript
export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL ?
    process.env.NEXT_PUBLIC_APP_URL + "/api/auth" :
    "http://localhost:3000/api/auth",  // Changed from 3001 to 3000
  plugins: [jwtClient()]
})
```

### Priority 2: Fix Deprecated datetime.utcnow()

**File:** `backend/models/task.py`

```python
from datetime import datetime, timezone

class Task(TaskBase, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    user_id: str = Field(index=True)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
```

**File:** `backend/api/endpoints/tasks.py`

```python
from datetime import datetime, timezone

# Line 92
next_date = calculate_next_due_date(
    db_obj.due_date or datetime.now(timezone.utc),  # Changed
    db_obj.recurrence_rule
)
```

**File:** `backend/generate_test_token.py`

```python
from datetime import datetime, timedelta, timezone

def create_test_token(user_id: str):
    expire = datetime.now(timezone.utc) + timedelta(minutes=60)  # Changed
    to_encode = {
        "sub": user_id,
        "exp": expire,
        "iat": datetime.now(timezone.utc)  # Changed
    }
    # ...
```

### Priority 3: Improve Error Handling

**File:** `frontend/src/lib/api.ts`

```typescript
api.interceptors.request.use(
  async (config) => {
    if (typeof window !== 'undefined') {
      try {
        const tokenResponse = await authClient.token();

        if (tokenResponse.error) {
          if (process.env.NODE_ENV === 'development') {
            console.error('[API] Token retrieval error:', tokenResponse.error);
          }
        } else if (tokenResponse.data?.token) {
          config.headers.Authorization = `Bearer ${tokenResponse.data.token}`;
        } else {
          if (process.env.NODE_ENV === 'development') {
            console.warn('[API] No token available - user may not be logged in');
          }
        }
      } catch (error) {
        if (process.env.NODE_ENV === 'development') {
          console.error('[API] Failed to retrieve JWT token:', error);
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);
```

---

## 🧪 TESTING CHECKLIST

Before deploying, verify:

- [ ] Frontend runs on port 3000 (not 3001)
- [ ] Backend runs on port 8000
- [ ] `NEXT_PUBLIC_APP_URL=http://localhost:3000` is set
- [ ] `NEXT_PUBLIC_API_URL=http://localhost:8000` is set
- [ ] `BETTER_AUTH_SECRET` matches in both `.env` files
- [ ] User can log in successfully
- [ ] JWT token appears in request headers (check Network tab)
- [ ] Backend returns 200 (not 401) for authenticated requests
- [ ] Tasks can be created, read, updated, deleted
- [ ] No deprecation warnings in backend logs
- [ ] No console errors in browser

---

## 📊 RISK ASSESSMENT

| Issue | Severity | Likelihood | Impact | Risk Score |
|-------|----------|------------|--------|------------|
| Port mismatch | High | Medium | High | 🔴 High |
| Deprecated datetime | Medium | High | Medium | 🟠 Medium |
| Type mismatch | Low | Low | Low | 🟢 Low |
| CORS redundancy | Low | Low | Low | 🟢 Low |
| Error handling | Medium | Medium | Medium | 🟡 Medium |
| User creation | Medium | Low | Medium | 🟡 Medium |
| Env var docs | Low | Low | Low | 🟢 Low |

**Overall Risk:** 🟡 **MEDIUM** - System is functional but has issues that should be addressed before production.

---

## 🎯 CONCLUSION

The frontend-backend integration is **functional and mostly well-implemented**. The authentication flow works correctly, type definitions match, and the API integration follows best practices.

**Key Strengths:**
- ✅ Proper JWT authentication with HS256
- ✅ Stateless token verification
- ✅ Optimistic UI updates
- ✅ Type-safe API calls
- ✅ Multi-tenant data isolation

**Must Fix Before Production:**
1. Port mismatch in auth-client.ts (Critical)
2. Deprecated datetime.utcnow() usage (High)
3. Improve error handling in Axios interceptor (Medium)

**Nice to Have:**
- Better user creation logic
- Remove redundant CORS config
- Improve environment variable documentation

With these fixes applied, the integration will be **production-ready** and robust.

---

## 📝 NEXT STEPS

1. Apply Priority 1 fix (port mismatch) immediately
2. Apply Priority 2 fix (datetime deprecation) before next deployment
3. Test authentication flow end-to-end
4. Monitor logs for any remaining issues
5. Consider adding integration tests for auth flow

**Estimated Time to Fix:** 30-45 minutes for all priority fixes.
