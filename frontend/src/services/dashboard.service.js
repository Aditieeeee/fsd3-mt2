const rawBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const API_BASE_URL = rawBaseUrl.trim().replace(/\/+$/, '').replace(/\/api$/i, '');
const DASHBOARD_URL = `${API_BASE_URL}/api/dashboard`;

export const getDashboardStats = async () => {
  const response = await fetch(DASHBOARD_URL);
  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`Unexpected server response (HTTP ${response.status})`);
  }
  if (!response.ok || payload.success === false) {
    throw new Error(payload.message || `Request failed with status ${response.status}`);
  }
  return payload;
};