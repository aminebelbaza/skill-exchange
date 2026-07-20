// Central API configuration
// Automatically switches between local dev and production backend
const API_BASE_URL = import.meta.env.PROD
  ? "https://skill-exchange-seven-psi.vercel.app"
  : "http://localhost:8000";

// Derive WebSocket URL from the API base URL
// http://... → ws://...   and   https://... → wss://...
const WS_URL = API_BASE_URL.replace(/^http/, 'ws');

export { API_BASE_URL, WS_URL };
