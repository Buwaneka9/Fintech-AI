// Small helpers for the login session.
//
// NOTE: The role read here comes from the JWT and is only used to decide what to
// SHOW (menus, redirects). It is not security. The backend re-checks the role
// from the database on every admin request.

const TOKEN_KEY = "token";

const decodePayload = (token) => {
  try {
    const base64 = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
    return JSON.parse(atob(padded));
  } catch {
    return null;
  }
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);

export const saveSession = (token) => localStorage.setItem(TOKEN_KEY, token);

export const clearSession = () => localStorage.removeItem(TOKEN_KEY);

// Returns { userId, role } for a valid, unexpired token, otherwise null.
export const getSession = () => {
  const token = getToken();
  if (!token) return null;

  const payload = decodePayload(token);
  if (!payload || !payload.userId) {
    clearSession();
    return null;
  }
  if (payload.exp && payload.exp * 1000 < Date.now()) {
    clearSession();
    return null;
  }

  // Tokens issued before roles existed have no role, so they count as a normal user.
  return { userId: payload.userId, role: payload.role || "user" };
};

export const isAdmin = () => getSession()?.role === "admin";
