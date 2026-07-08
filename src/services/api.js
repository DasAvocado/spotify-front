import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8085/api/v1' // Asegúrate de que el puerto de tu BFF sea este
});

// ==========================================
// EL INTERCEPTOR: La magia de Axios
// ==========================================
api.interceptors.request.use(
    (config) => {
        // Antes de que cualquier petición salga, buscamos el token
        const token = localStorage.getItem('miTokenJWT');
        
        // Si hay un token guardado, se lo pegamos en los Headers
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// ==========================================
// RUTAS PÚBLICAS Y PRIVADAS
// ==========================================

export const getDashboardData = async () => {
    const response = await api.get('/dashboard');
    return response.data;
};

export const addSong = async (songData) => {
    const response = await api.post('/catalog', songData);
    return response.data;
};

export const updateSong = async (id, songData) => {
    const response = await api.put(`/catalog/${id}`, songData);
    return response.data;
};

export const deleteSong = async (id) => {
    const response = await api.delete(`/catalog/${id}`);
    return response.data;
};

export const registerUser = async (userData) => {
    const response = await api.post('/users/register', userData);
    return response.data;
};

export const loginUser = async (credentials) => {
    const response = await api.post('/users/login', credentials);
    
    // Imprime la respuesta para verificar que el bff mande el token en el body
    console.log("Respuesta del login en React:", response.data);
    
    // Si el bff modificado nos manda el token en 'response.data.token', lo guardamos:
    if (response.data && response.data.token) {
        localStorage.setItem('miTokenJWT', response.data.token);
        console.log("¡Token guardado exitosamente en LocalStorage! ✅");
    } else {
        console.error("❌ El backend respondió, pero no venía la propiedad '.token' en los datos.");
    }
    
    return response.data;
};
// --- FUNCIONES DE PLAYLIST ---
export const createPlaylist = async (playlistData) => {
    const response = await api.post('/playlists', playlistData);
    return response.data;
};

export const addSongToPlaylist = async (playlistId, songId) => {
    const response = await api.post(`/playlists/${playlistId}/songs/${songId}`);
    return response.data;
};

export const deletePlaylist = async (id) => {
    const response = await api.delete(`/playlists/${id}`);
    return response.data;
};

// --- FUNCIONES DE STREAMING ---
export const notifyStream = async (streamData) => {
    const response = await api.post('/streaming', streamData);
    return response.data;
};

export const getCurrentStream = async () => {
    const response = await api.get('/streaming/current');
    return response.data;
};