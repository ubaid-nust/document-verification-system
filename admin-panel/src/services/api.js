import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  adminSignUp: (name, username, password) =>
    api.post('/admin/signup', { name, username, password }),
  adminLogin: (username, password) =>
    api.post('/admin/login', { username, password }),
  userSignUp: (name, email, password) =>
    api.post('/user/signup', { name, email, password }),
  userLogin: (email, password) =>
    api.post('/user/login', { email, password }),
  getProfile: () => api.get('/profile'),
  healthCheck: () => api.get('/health'),
};

export const adminService = {
  getStats: () => api.get('/admin/stats'),
  getFrames: () => api.get('/admin/frames'),
  getUsers: () => api.get('/admin/users'),
};

export default api;
