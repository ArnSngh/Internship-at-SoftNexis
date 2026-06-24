import axios from 'axios';

// Task 2: Centralized API service
const API = axios.create({
  baseURL: '/api',
});

// Task 3: Automatically attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers['x-auth-token'] = token;
  return config;
});

// ─── Products ──────────────────────────────────────────────────────────────────

// Task 4: pagination + search query params
export const fetchProducts = (page = 1, limit = 10, query = '') => {
  const params = new URLSearchParams({ page, limit });
  if (query) params.append('query', query);
  return API.get(`/products?${params.toString()}`);
};

export const fetchProductById = (id)           => API.get(`/products/${id}`);

// Task 4: multipart/form-data for image upload
export const createProduct = (formData)        =>
  API.post('/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const updateProduct = (id, formData)    =>
  API.put(`/products/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export const deleteProduct = (id)              => API.delete(`/products/${id}`);

export const searchProducts = (query)          => API.get(`/products/search?query=${query}`);

export default API;
