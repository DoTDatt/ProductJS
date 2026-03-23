import axiosInstance from '../api/axios';

const productService = {
  getAll: (params = {}) => axiosInstance.get('/products', { params }),
  getById: (id) => axiosInstance.get(`/products/${id}`),
  create: (data) => axiosInstance.post('/products', data),
  update: (id, data) => axiosInstance.put(`/products/${id}`, data),
  remove: (id) => axiosInstance.delete(`/products/${id}`),
};

export default productService;