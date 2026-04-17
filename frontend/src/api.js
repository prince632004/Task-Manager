import axios from 'axios';

// Use VITE_API_URL if present, otherwise fallback to relative path (Vercel routes)
// For local dev without Vercel, it defaults to localhost if proxy is set or we can rely on standard relative paths
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api', 
});

// Add a request interceptor to attach the JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
