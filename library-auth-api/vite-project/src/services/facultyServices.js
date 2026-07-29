import axios from "axios";

const API_URL = 'http://localhost:5000/api/faculties';


export const getFaculties = axios.get(API_URL);
export const GetFacultyById = (id) => axios.get(`${API_URL}/${id}`);
export const createFaculty = (data) => axios.post(API_URL, data)
export const updateFaculty = (id, data) => axios.put(`${API_URL}/${id}`, data)
export const deleteFaculty = (id) => axios.delete(`${API_URL}/${id}`)
