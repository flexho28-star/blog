import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_URL,
});

// Add token to requests
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
};

// Posts API
export const postsAPI = {
  getAll: (page = 1, limit = 10, search = '') =>
    apiClient.get('/posts', { params: { page, limit, search } }),
  getById: (id) => apiClient.get(`/posts/${id}`),
  create: (data) => apiClient.post('/posts', data),
  update: (id, data) => apiClient.put(`/posts/${id}`, data),
  delete: (id) => apiClient.delete(`/posts/${id}`),
  toggleLike: (id) => apiClient.post(`/posts/${id}/like`),
};

// Comments API
export const commentsAPI = {
  getByPost: (postId) => apiClient.get(`/comments/post/${postId}`),
  add: (data) => apiClient.post('/comments', data),
  delete: (id) => apiClient.delete(`/comments/${id}`),
};

export default apiClient;
