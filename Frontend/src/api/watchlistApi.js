// src/api/watchlistApi.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Automatically attach token to every request if available
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
}, (error) => {
  return Promise.reject(error);
});

// ========================
// ✅ API Functions
// ========================

export const getWatchlist = () => API.get('/watchlist');

export const addToWatchlist = (movie) => {
  if (!movie || !movie.movieId) {
    throw new Error('Invalid movie data: movieId is required');
  }
  return API.post('/watchlist', movie);
};

export const removeFromWatchlist = (movieId) => {
  if (!movieId) {
    throw new Error('movieId is required for removal');
  }
  return API.delete(`/watchlist/${movieId}`);
};
