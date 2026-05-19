import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

// Ajouter le token automatiquement à chaque requête
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// Auth
export const register = (data) => API.post('/auth/register', data);
export const login = (data) => API.post('/auth/login', data);

// Users
export const getProfil = (id) => API.get(`/users/${id}`);
export const modifierProfil = (data) => API.put('/users/modifier', data);

// Posts
export const getTousPosts = (params) => API.get('/posts', { params });
export const getPost = (id) => API.get(`/posts/${id}`);
export const creerPost = (data) => API.post('/posts', data);
export const modifierPost = (id, data) => API.put(`/posts/${id}`, data);
export const supprimerPost = (id) => API.delete(`/posts/${id}`);

// Messages
export const getConversations = () => API.get('/messages/conversations');
export const getMessages = (conversationId) => API.get(`/messages/${conversationId}`);
export const envoyerMessage = (data) => API.post('/messages', data);

// Notifications
export const getNotifications = () => API.get('/notifications');
export const marquerCommeLue = (id) => API.put(`/notifications/${id}`);

// Interactions
export const toggleLike = (postId) => API.post(`/interactions/like/${postId}`);
export const getLikes = (postId) => API.get(`/interactions/likes/${postId}`);
export const commenter = (postId, data) => API.post(`/interactions/commentaire/${postId}`, data);
export const getCommentaires = (postId) => API.get(`/interactions/commentaires/${postId}`);
export const supprimerCommentaire = (id) => API.delete(`/interactions/commentaire/${id}`);