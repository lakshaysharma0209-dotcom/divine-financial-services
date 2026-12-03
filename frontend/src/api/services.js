import { apiRequest } from './client';

export const authApi = {
  register: (payload) => apiRequest('/auth/register', { method: 'POST', body: payload }),
  login: (payload) => apiRequest('/auth/login', { method: 'POST', body: payload }),
  getMe: () => apiRequest('/auth/me'),
  updateProfile: (payload) => apiRequest('/auth/me', { method: 'PATCH', body: payload }),
};

export const tasksApi = {
  list: (params = {}) => {
    const query = new URLSearchParams();
    if (params.status) query.set('status', params.status);
    if (params.priority) query.set('priority', params.priority);
    if (params.category) query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    const qs = query.toString();
    return apiRequest(`/tasks${qs ? `?${qs}` : ''}`);
  },
  create: (payload) => apiRequest('/tasks', { method: 'POST', body: payload }),
  update: (id, payload) => apiRequest(`/tasks/${id}`, { method: 'PATCH', body: payload }),
  remove: (id) => apiRequest(`/tasks/${id}`, { method: 'DELETE' }),
};

export const inquiriesApi = {
  create: (payload) => apiRequest('/inquiries', { method: 'POST', body: payload }),
  list: () => apiRequest('/inquiries'),
  updateStatus: (id, payload) => apiRequest(`/inquiries/${id}`, { method: 'PATCH', body: payload }),
  remove: (id) => apiRequest(`/inquiries/${id}`, { method: 'DELETE' }),
};

export const contactsApi = {
  create: (payload) => apiRequest('/contacts', { method: 'POST', body: payload }),
  list: () => apiRequest('/contacts'),
};

export const domainApi = {
  getTestimonials: () => apiRequest('/testimonials'),
  createTestimonial: (payload) =>
    apiRequest('/testimonials', { method: 'POST', body: payload }),
  getCalculations: () => apiRequest('/calculations'),
  saveCalculation: (payload) => apiRequest('/calculations', { method: 'POST', body: payload }),
  deleteCalculation: (id) => apiRequest(`/calculations/${id}`, { method: 'DELETE' }),
};
