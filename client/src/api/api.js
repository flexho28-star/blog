import apiClient from './client';

// Auth API calls
export const registerUser = (username, email, password) =>
  apiClient.post('/auth/register', { username, email, password });

export const loginUser = (email, password) =>
  apiClient.post('/auth/login', { email, password });

export const getCurrentUser = () => apiClient.get('/auth/me');

// Post API calls
export const getAllPosts = (page = 1, limit = 10, search = '') =>
  apiClient.get('/posts', { params: { page, limit, search } });

export const getPostById = (id) => apiClient.get(`/posts/${id}`);

export const createPost = (title, content) =>
  apiClient.post('/posts', { title, content });

export const updatePost = (id, title, content) =>
  apiClient.put(`/posts/${id}`, { title, content });

export const deletePost = (id) => apiClient.delete(`/posts/${id}`);

export const likePost = (id) => apiClient.post(`/posts/${id}/like`);

export const getPostsByUser = (userId) =>
  apiClient.get(`/posts/user/${userId}`);

// Comment API calls
export const addComment = (text, postId) =>
  apiClient.post('/comments', { text, postId });

export const getCommentsByPost = (postId) =>
  apiClient.get(`/comments/${postId}`);

export const deleteComment = (id) => apiClient.delete(`/comments/${id}`);

export const updateComment = (id, text) =>
  apiClient.put(`/comments/${id}`, { text });
