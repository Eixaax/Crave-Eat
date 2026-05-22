import axios from 'axios';

// This is our configured axios instance
// Every API call in the app goes through this
const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // free mock API for practice
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// REQUEST interceptor — runs before every request
// Perfect for attaching auth tokens
api.interceptors.request.use(
  (config) => {
    // const token = getStoredToken();
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    console.log(`[API] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE interceptor — runs after every response
// Perfect for handling 401 (unauthorized) globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.log('[API] Unauthorized — redirect to login');
    }
    return Promise.reject(error);
  }
);

export default api;