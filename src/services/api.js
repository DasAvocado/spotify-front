import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8085/api/v1'
});

export const getDashboardData = async () => {
    try {
        const response = await api.get('/dashboard');
        return response.data;
    } catch (error) {
        console.error("Error conectando al BFF:", error);
        throw error;
    }
};

export const addSong = async (songData) => {
    const response = await api.post('/catalog', songData);
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await api.post('/users/register', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await api.post('/users/login', credentials); 
    return response.data;
};

export const deleteSong = async (id) => {
    const response = await api.delete(`/catalog/${id}`);
    return response.data; 
};

export const updateSong = async (id, songData) => {
    const response = await api.put(`/catalog/${id}`, songData);
    return response.data;
};