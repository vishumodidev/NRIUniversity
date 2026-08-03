import axios from 'axios'

const API_URL = 'http://localhost:5001/api/auth';

export const signup = async (userData) => {
    try {
        const res = await axios.post(`${API_URL}/register`, userData)
        return res.data
    } catch (error) {
        console.error(error)
        throw error;
    }
}

export const signin = async (userData) => {
    try {
        const res = await axios.post(`${API_URL}/login`, userData)
        return res.data
    } catch (error) {
        console.error(error)
        throw error;
    }
}