import axios from 'axios';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api',
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('stickverse-auth');
    if (stored) {
      const { state } = JSON.parse(stored);
      if (state?.user?.token) {
        config.headers.Authorization = `Bearer ${state.user.token}`;
      }
    }
  }
  return config;
});

export default api;

// Auth
export const authAPI = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
};

// Products
export const productAPI = {
  getAll: (params?: any) => api.get('/products', { params }),
  getOne: (id: string) => api.get(`/products/${id}`),
  create: (data: any) => api.post('/products', data),
  update: (id: string, data: any) => api.put(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  addReview: (id: string, data: any) => api.post(`/products/${id}/reviews`, data),
  toggleWishlist: (id: string) => api.post(`/products/${id}/wishlist`),
};

// Orders
export const orderAPI = {
  createPaymentIntent: (data: any) => api.post('/orders/payment-intent', data),
  create: (data: any) => api.post('/orders', data),
  getMyOrders: () => api.get('/orders/my'),
  getOne: (id: string) => api.get(`/orders/${id}`),
};

// Admin
export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: () => api.get('/admin/users'),
  updateUser: (id: string, data: any) => api.put(`/admin/users/${id}`, data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`),
  approveCreator: (id: string) => api.post(`/admin/users/${id}/approve-creator`),
  getPendingProducts: () => api.get('/admin/products/pending'),
  approveProduct: (id: string) => api.post(`/admin/products/${id}/approve`),
  getAllOrders: () => api.get('/orders'),
  updateOrderStatus: (id: string, data: any) => api.put(`/orders/${id}/status`, data),
};
