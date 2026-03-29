import api from '../api/axios';

/**
 * Service de gestion de l'authentification
 */
export const login = async (credentials) => {
    // credentials contient { email, password }
    const response = await api.post('/auth/login', credentials);
    
    // Axios met la réponse du serveur dans .data
    return response.data; 
};

export const register = async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
};

export const logout = async () => {
    const response = await api.post('/auth/logout');
    return response.data;
};

// Optionnel : Récupérer le profil de l'utilisateur connecté
export const getMe = async () => {
    const response = await api.get('/auth/me');
    return response.data;
};