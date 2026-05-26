import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    withCredentials: true
});

export const authAPI = {
    register: (data) => API.post('/auth/register', data),
    login: (data) => API.post('/auth/login', data),
    logout: () => API.post('/auth/logout'),
    check: () => API.get('/auth/check'),
};

export const carAPI = {
    add: (data) => API.post('/cars', data),
    getAll: () => API.get('/cars'),
    update: (plate, data) => API.put(`/cars/${plate}`, data),
    delete: (plate) => API.delete(`/cars/${plate}`),
};

export const slotAPI = {
    add: (data) => API.post('/slots', data),
    getAll: () => API.get('/slots'),
    update: (id, data) => API.put(`/slots/${id}`, data),
    delete: (id) => API.delete(`/slots/${id}`),
};

export const recordAPI = {
    create: (data) => API.post('/records', data),
    getAll: () => API.get('/records'),
    update: (id, data) => API.put(`/records/${id}`, data),
    updateExit: (id) => API.put(`/records/${id}/exit`),
    delete: (id) => API.delete(`/records/${id}`),
};

export const paymentAPI = {
    add: (data) => API.post('/payments', data),
    getAll: () => API.get('/payments'),
    update: (id, data) => API.put(`/payments/${id}`, data),
    delete: (id) => API.delete(`/payments/${id}`),
    getBill: (id) => API.get(`/payments/bill/${id}`),
};

export default API;
