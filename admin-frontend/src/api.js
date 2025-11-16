import axios from 'axios';

const API_URL = "http://localhost:8081/api/admins";

export const getAdmins = () => axios.get(API_URL);

export const getAdminById = (id) => axios.get(`${API_URL}/${id}`);

export const createAdmin = (data) => axios.post(API_URL, data);

export const updateAdmin = (id, data) => axios.put(`${API_URL}/${id}`, data);

export const deleteAdmin = (id) => axios.delete(`${API_URL}/${id}`);