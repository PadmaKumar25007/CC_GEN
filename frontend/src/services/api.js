import axios from 'axios';

/**
 * Single Axios instance for every backend call.
 * The base URL comes from VITE_API_BASE_URL (see frontend/.env.example);
 * it defaults to the local Express API so the app works out of the box.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10_000,
});

export default api;
