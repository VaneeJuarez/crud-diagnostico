import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const getEstudiantes = () => API.get('/estudiantes');
export const createEstudiante = (data) => API.post('/estudiantes', data);
export const updateEstudiante = (id, data) => API.put(`/estudiantes/${id}`, data);
export const deleteEstudiante = (id) => API.delete(`/estudiantes/${id}`);