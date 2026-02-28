import API from './api';

export const getAiDiagnosis = (symptoms) => API.post('/ai/diagnose', { symptoms });
export const getAiExplanation = (prescriptionId) => API.post('/ai/explain', { prescriptionId });