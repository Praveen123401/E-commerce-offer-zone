import axios from 'axios';

const API_BASE = 'http://localhost:3000/api/v1';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// PRODUCTS
export const getProducts = (filters) => api.get('/products', { params: filters });
export const getProductById = (id) => api.get(`/products/${id}`);
export const getFeaturedProducts = () => api.get('/products/featured');
export const getProductsByCategory = (category) => api.get(`/products/category/${category}`);
export const checkProductStock = (productId, quantity) =>
  api.post('/products/check-stock', { productId, quantity });

// ORDERS
export const createOrder = (orderData) => api.post('/orders', orderData);
export const getOrders = () => api.get('/orders/user');
export const getOrderById = (orderId) => api.get(`/orders/${orderId}`);
export const updateOrderStatus = (orderId, status, note) =>
  api.put(`/orders/${orderId}/status`, { status, note });
export const updateTrackingInfo = (orderId, trackingData) =>
  api.put(`/orders/${orderId}/tracking`, trackingData);
export const requestOrderCancellation = (orderId, reason) =>
  api.post(`/orders/${orderId}/request-cancellation`, { reason });

// DISCOUNTS
export const validateDiscount = (code, totalAmount) =>
  api.post('/discounts/validate', { code, totalAmount });
export const applyDiscount = (code) =>
  api.post('/discounts/apply', { code });
export const getActiveDiscounts = () =>
  api.get('/discounts/active');

// OFFERS
export const getOffers = () => api.get('/offers');
export const getActiveOffers = () => api.get('/offers');
export const getFeaturedOffers = () => api.get('/offers/featured');
export const getOffersByCategory = (category) =>
  api.get(`/offers/category/${category}`);

// EXCHANGE & RETURN
export const requestExchange = (exchangeData) =>
  api.post('/exchange-return/exchange', exchangeData);
export const requestReturn = (returnData) =>
  api.post('/exchange-return/return', returnData);
export const getUserExchangeReturns = () =>
  api.get('/exchange-return/user');
export const getExchangeReturnById = (id) =>
  api.get(`/exchange-return/${id}`);

export default api;
