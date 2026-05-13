// src/services/api.js
// Centralise tous les appels HTTP vers le backend Express

import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
});

// Injecter automatiquement le token JWT dans chaque requête
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('jokko_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Intercepter les erreurs 401 (token expiré)
API.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('jokko_token');
      localStorage.removeItem('jokko_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

// ─── AUTH ──────────────────────────────────────────────
export const authAPI = {
  register: (data)       => API.post('/auth/register', data),
  login:    (data)       => API.post('/auth/login', data),
  getMe:    ()           => API.get('/auth/me'),
};

// ─── ARTISANS ──────────────────────────────────────────
export const artisanAPI = {
  getAll:   (params)     => API.get('/artisans', { params }),       // ?metier=&localisation=
  getById:  (id)         => API.get(`/artisans/${id}`),
  create:   (formData)   => API.post('/artisans', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  update:   (id, formData) => API.put(`/artisans/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete:   (id)         => API.delete(`/artisans/${id}`),
};

// ─── REVIEWS ───────────────────────────────────────────
export const reviewAPI = {
  getByArtisan: (artisanId)  => API.get(`/reviews/${artisanId}`),
  create:       (data)       => API.post('/reviews', data),
  delete:       (id)         => API.delete(`/reviews/${id}`),
};

export default API;
