import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Yeh interceptor har request mein token daal dega
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`; // "Bearer " ke baad space lazmi hai
  }
  return config;
});

export default API;