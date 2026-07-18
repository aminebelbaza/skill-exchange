// Central API configuration
// In development: http://localhost:8000  (from .env file)
// In production: your Render backend URL (from Vercel environment variables)

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// Derive WebSocket URL from the API URL
// http://... → ws://...   and   https://... → wss://...
const WS_URL = API_URL.replace(/^http/, 'ws');

export { API_URL, WS_URL };
