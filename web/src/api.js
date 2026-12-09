import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api' // The /api is back here!
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export function setToken(token) {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
}

export { api };
export default api;