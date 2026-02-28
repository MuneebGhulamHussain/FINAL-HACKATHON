import API from './api';

export const getAdminStats = () => API.get('/admin/stats');
export const getAllDoctors = () => API.get('/admin/doctors');
export const deleteUser = (id) => API.delete(`/admin/users/${id}`);