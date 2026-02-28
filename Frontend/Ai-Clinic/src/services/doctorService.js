import API from './api';

export const getDoctorStats = () => API.get('/doctor/dashboard');
export const createPrescription = (data) => API.post('/doctor/prescriptions', data);
export const getPatientHistory = (id) => API.get(`/doctor/patient-history/${id}`);
export const downloadPDF = (id) => API.get(`/doctor/prescriptions/${id}/download`, { responseType: 'blob' });