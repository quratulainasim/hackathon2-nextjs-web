/**
 * Helper functions to get Better Auth session token
 */

export function getBetterAuthToken(): string | null {
  if (typeof window === 'undefined') {
    return null;
  }

  // First, try the specific Better Auth jwtClient storage location
  // The jwtClient plugin stores the token in localStorage under this key
  let token = localStorage.getItem('better-auth:session:token');
  if (token) {
    try {
      // jwtClient stores the JWT token directly as a string
      const parsed = JSON.parse(token);
      if (typeof parsed === 'string') {
        return parsed; // This is the JWT token
      } else if (parsed.token) {
        return parsed.token; // In case it's wrapped in an object
      }
    } catch {
      // If it's not JSON, it's likely already a JWT string
      return token;
    }
  }

  // Try all possible Better Auth token storage keys
  const tokenKeys = [
    'better-auth-session-token',    // Alternative key
    'better-auth-token',            // General token key
    'auth-token',                   // Common auth key
    'auth_token',                   // Snake case variant
  ];

  for (const key of tokenKeys) {
    const token = localStorage.getItem(key) || sessionStorage.getItem(key);
    if (token) {
      try {
        // Try parsing as JSON first (Better Auth might store as JSON object)
        const parsed = JSON.parse(token);
        if (typeof parsed === 'string') {
          return parsed;
        } else if (parsed.accessToken) {
          return parsed.accessToken;
        } else if (parsed.token) {
          return parsed.token;
        } else {
          return token;
        }
      } catch {
        // If not JSON, return as-is
        return token;
      }
    }
  }

  // Additionally, try to get the token from Better Auth's session state
  // Check if Better Auth session exists and has a token
  try {
    const session = JSON.parse(localStorage.getItem('better-auth-session') || 'null');
    if (session && session.access_token) {
      return session.access_token;
    }
  } catch (e) {
    // Ignore parsing errors
  }

  // Check for any JWT token that might be stored (starts with "ey" which is "header" in base64)
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      const value = localStorage.getItem(key);
      if (value && value.startsWith('ey')) {
        // This looks like a JWT token (starts with "ey" which is "header" in base64)
        // Verify it has 3 parts (header.payload.signature)
        const parts = value.split('.');
        if (parts.length === 3) {
          return value;
        }
      }
    }
  }

  return null;
}

export async function waitForAuthToken(timeout: number = 5000): Promise<string | null> {
  return new Promise((resolve) => {
    const startTime = Date.now();

    function checkToken() {
      const token = getBetterAuthToken();
      if (token) {
        resolve(token);
        return;
      }

      if (Date.now() - startTime < timeout) {
        setTimeout(checkToken, 100); // Check every 100ms
      } else {
        resolve(null);
      }
    }

    checkToken();
  });
}