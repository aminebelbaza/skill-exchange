// Central API configuration
// Uses the VITE_API_URL environment variable, falling back to localhost for development
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

// Derive WebSocket URL from the API base URL
// http://... → ws://...   and   https://... → wss://...
const WS_URL = API_BASE_URL.replace(/^http/, 'ws');

export { API_BASE_URL, WS_URL };
