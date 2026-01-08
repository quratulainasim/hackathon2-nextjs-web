import { createAuthClient } from "better-auth/react"
import { jwtClient } from "better-auth/client/plugins"

// CRITICAL: baseURL must include the /api/auth path for Better Auth to work
// Use dynamic origin detection to handle any port (3000, 3001, 3002, 3003, etc.)
const getBaseURL = () => {
  // In browser, use the current origin to automatically match the running port
  if (typeof window !== 'undefined') {
    return window.location.origin + "/api/auth";
  }
  // During SSR, fall back to env variable or default
  return process.env.NEXT_PUBLIC_APP_URL
    ? process.env.NEXT_PUBLIC_APP_URL + "/api/auth"
    : "http://localhost:3000/api/auth";
};

export const authClient = createAuthClient({
  baseURL: getBaseURL(),
  plugins: [jwtClient()]
})
