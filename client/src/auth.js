// auth.js - handles token storage and authenticated fetch with refresh

export function setTokens({ accessToken, refreshToken, isAdmin }) {
  if (accessToken) localStorage.setItem('accessToken', accessToken);
  if (refreshToken) localStorage.setItem('refreshToken', refreshToken);
  if (isAdmin !== undefined) localStorage.setItem('isAdmin', isAdmin ? 'true' : 'false');
}

export function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('isAdmin');
}

export function getAccessToken() {
  return localStorage.getItem('accessToken');
}

export function getRefreshToken() {
  return localStorage.getItem('refreshToken');
}

// Helper to fetch with auto-refresh
export async function authFetch(url, options = {}) {
  let accessToken = getAccessToken();
  options.headers = options.headers || {};
  if (accessToken) {
    options.headers['Authorization'] = `Bearer ${accessToken}`;
  }
  let response = await fetch(url, options);
  if (response.status === 401 || response.status === 403) {
    // Try refresh
    const refreshToken = getRefreshToken();
    if (!refreshToken) throw new Error('No refresh token');
    const refreshRes = await fetch('http://localhost:4000/refresh-token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken })
    });
    const refreshData = await refreshRes.json();
    if (refreshData.accessToken) {
      setTokens({ accessToken: refreshData.accessToken });
      options.headers['Authorization'] = `Bearer ${refreshData.accessToken}`;
      response = await fetch(url, options); // retry
    } else {
      clearTokens();
      throw new Error('Session expired');
    }
  }
  return response;
}
