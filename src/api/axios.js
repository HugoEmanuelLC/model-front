import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3000/api/v1', // L'URL de ton serveur Node
    withCredentials: true, // IMPORTANT pour les cookies/sessions
});

export default api;