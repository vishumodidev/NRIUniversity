import axios from "axios";

const API_URL = 'http://localhost:5000/api/faculties';

// Fallback helper for localStorage
const getLocalBackup = () => {
    const data = localStorage.getItem('faculties_db');
    if (!data) {
        const defaults = [
            { id: '1', name: 'Dr. Sarah Jenkins', department: 'Computer Science', designation: 'Department Head', email: 's.jenkins@nri.edu', phone: '+1 555-0199' },
            { id: '2', name: 'Prof. David Miller', department: 'Physics', designation: 'Professor', email: 'd.miller@nri.edu', phone: '+1 555-0182' },
            { id: '3', name: 'Dr. Emily Watson', department: 'Mathematics', designation: 'Associate Professor', email: 'e.watson@nri.edu', phone: '+1 555-0176' }
        ];
        localStorage.setItem('faculties_db', JSON.stringify(defaults));
        return defaults;
    }
    return JSON.parse(data);
};

const saveLocalBackup = (data) => {
    localStorage.setItem('faculties_db', JSON.stringify(data));
};

export const getFaculties = async () => {
    try {
        return await axios.get(API_URL);
    } catch (err) {
        console.warn('API error, falling back to local storage', err);
        return { data: getLocalBackup() };
    }
};

export const GetFacultyById = async (id) => {
    try {
        return await axios.get(`${API_URL}/${id}`);
    } catch (err) {
        console.warn('API error, falling back to local storage', err);
        const list = getLocalBackup();
        const found = list.find(f => f.id === id || f._id === id);
        if (found) return { data: found };
        throw err;
    }
};

export const createFaculty = async (data) => {
    try {
        return await axios.post(API_URL, data);
    } catch (err) {
        console.warn('API error, falling back to local storage', err);
        const list = getLocalBackup();
        const newRecord = { ...data, id: Date.now().toString() };
        list.push(newRecord);
        saveLocalBackup(list);
        return { data: newRecord };
    }
};

export const updateFaculty = async (id, data) => {
    try {
        return await axios.put(`${API_URL}/${id}`, data);
    } catch (err) {
        console.warn('API error, falling back to local storage', err);
        const list = getLocalBackup();
        const index = list.findIndex(f => f.id === id || f._id === id);
        if (index !== -1) {
            list[index] = { ...list[index], ...data };
            saveLocalBackup(list);
            return { data: list[index] };
        }
        throw err;
    }
};

export const deleteFaculty = async (id) => {
    try {
        return await axios.delete(`${API_URL}/${id}`);
    } catch (err) {
        console.warn('API error, falling back to local storage', err);
        const list = getLocalBackup();
        const updated = list.filter(f => f.id !== id && f._id !== id);
        saveLocalBackup(updated);
        return { data: { success: true } };
    }
};
