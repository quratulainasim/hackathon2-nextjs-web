/**
 * Centralized Axios API Client for FastAPI Backend Integration
 *
 * This client automatically attaches Better Auth JWT tokens to all requests
 * and handles authentication errors gracefully.
 *
 * Architecture:
 * - Frontend: Next.js 15 (App Router) with Better Auth
 * - Backend: FastAPI with JWT verification (HS256)
 * - Token Flow: Better Auth session → JWT token → Authorization header
 *
 * Security:
 * - Tokens are never stored in localStorage (Better Auth manages this)
 * - Tokens are only attached in browser context (client-side)
 * - 401 errors don't force logout (graceful degradation)
 */

import axios from 'axios';
import { authClient } from './auth-client';

// Create Axios instance with FastAPI backend configuration
const api = axios.create({
  baseURL: (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000') + '/api/v1',
  withCredentials: false, // Better Auth uses header-based auth, not cookies
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout for API requests
});

/**
 * Request Interceptor: Automatically attach Better Auth JWT token
 *
 * This interceptor runs before every API request and:
 * 1. Checks if we're in browser context (client-side only)
 * 2. Fetches the JWT token from Better Auth session
 * 3. Attaches it as "Authorization: Bearer <token>"
 *
 * Why this works:
 * - Better Auth's jwtClient plugin generates stateless JWT tokens
 * - authClient.token() retrieves the current session token
 * - FastAPI backend verifies the JWT signature using HS256
 */
api.interceptors.request.use(
  async (config) => {
    // Only attach tokens in browser context (not during SSR)
    if (typeof window !== 'undefined') {
      try {
        // Get JWT token from Better Auth session
        // This is the recommended approach per Better Auth documentation
        const tokenResponse = await authClient.token();

        // Handle explicit error response
        if (tokenResponse.error) {
          if (process.env.NODE_ENV === 'development') {
            console.error('[API] Token retrieval error:', tokenResponse.error);
          }
          // Continue without token - backend will return 401 if auth required
        } else if (tokenResponse.data?.token) {
          // Attach JWT as Bearer token
          config.headers.Authorization = `Bearer ${tokenResponse.data.token}`;
        } else {
          // No token and no error - user likely not logged in
          if (process.env.NODE_ENV === 'development') {
            console.warn('[API] No token available - user may not be logged in');
          }
        }
      } catch (error) {
        // Don't block the request if token retrieval fails
        // The backend will return 401 if authentication is required
        if (process.env.NODE_ENV === 'development') {
          console.error('[API] Failed to retrieve JWT token:', error);
        }
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor: Handle authentication errors gracefully
 *
 * This interceptor handles 401 errors without forcing logout:
 * - The frontend session might still be valid
 * - The backend might be temporarily unavailable
 * - Components can handle 401s individually (show login prompt, etc.)
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Log in development for debugging
      if (process.env.NODE_ENV === 'development') {
        console.warn('[API] 401 Unauthorized: Backend authentication failed');
      }
      // Don't redirect - let components handle auth state
      // This prevents redirect loops and allows graceful degradation
    }
    return Promise.reject(error);
  }
);

export default api;
