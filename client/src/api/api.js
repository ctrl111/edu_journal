import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Students API
export const studentsAPI = {
  getAll: () => api.get('/students'),
  getById: (id) => api.get(`/students/${id}`),
  search: (term) => api.get(`/students/search?term=${term}`),
  create: (data) => api.post('/students', data),
  update: (id, data) => api.put(`/students/${id}`, data),
  delete: (id) => api.delete(`/students/${id}`),
};

// Subjects API
export const subjectsAPI = {
  getAll: () => api.get('/subjects'),
  getById: (id) => api.get(`/subjects/${id}`),
  search: (term) => api.get(`/subjects/search?term=${term}`),
  create: (data) => api.post('/subjects', data),
  update: (id, data) => api.put(`/subjects/${id}`, data),
  delete: (id) => api.delete(`/subjects/${id}`),
};

// Classes API
export const classesAPI = {
  getAll: () => api.get('/classes'),
  getById: (id) => api.get(`/classes/${id}`),
  create: (data) => api.post('/classes', data),
};

// Parents API
export const parentsAPI = {
  getAll: () => api.get('/parents'),
  getById: (id) => api.get(`/parents/${id}`),
  create: (data) => api.post('/parents', data),
};

// Student-Parent Relationships API
export const studentParentsAPI = {
  getAll: () => api.get('/student-parents'),
  getByStudent: (studentId) => api.get(`/student-parents/student/${studentId}`),
  getByParent: (parentId) => api.get(`/student-parents/parent/${parentId}`),
  create: (data) => api.post('/student-parents', data),
  delete: (studentId, parentId) => api.delete(`/student-parents/student/${studentId}/parent/${parentId}`),
};

// Enrollments API
export const enrollmentsAPI = {
  getAll: () => api.get('/enrollments'),
  create: (data) => api.post('/enrollments', data),
};

// Assessments API
export const assessmentsAPI = {
  getAll: () => api.get('/assessments'),
  getById: (id) => api.get(`/assessments/${id}`),
  create: (data) => api.post('/assessments', data),
  update: (id, data) => api.put(`/assessments/${id}`, data),
};

// Assessment Types API
export const assessmentTypesAPI = {
  getAll: () => api.get('/assessment-types'),
  getById: (id) => api.get(`/assessment-types/${id}`),
};

