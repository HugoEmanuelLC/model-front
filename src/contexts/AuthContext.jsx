import { createContext, useState, useContext, useEffect, useCallback, useMemo } from 'react';
import * as authService from '../services/auth.service';
import api from '../api/axios';


// LE CONTEXTE D'AUTHENTIFICATION
const AuthContext = createContext();


// LE PROVIDER D'AUTHENTIFICATION
export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'authenticated' | 'unauthenticated'

    // 1. Vérification de la session au démarrage
    const checkAuth = useCallback(async () => {
        setStatus('loading');
        try {
            const data = await authService.getMe();
            setUser(data.user);
            setStatus('authenticated');
        } catch (error) {
            setUser(null);
            setStatus('unauthenticated');
        }
    }, []);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    // 2. Intercepteur de sécurité (Le garde du corps)
    // Si l'API renvoie une 401 (Non autorisé), on déconnecte le front proprement.
    useEffect(() => {
        const interceptor = api.interceptors.response.use(
            (response) => response,
            (error) => {
                if (error.response?.status === 401) {
                    setUser(null);
                    setStatus('unauthenticated');
                }
                return Promise.reject(error);
            }
        );
        return () => api.interceptors.response.eject(interceptor);
    }, []);

    // 3. Actions d'authentification
    const login = async (credentials) => {
        const data = await authService.login(credentials);
        setUser(data.user);
        setStatus('authenticated');
        return data;
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
        setStatus('unauthenticated');
    };

    const registerUser = async (email, password, name) => {
        setStatus('loading');
        try {
            // 1. Appel au service Appwrite
            const newUser = await authService.createAccount(email, password, name);
            
            // 2. Optionnel : On connecte l'utilisateur direct après l'inscription
            const sessionUser = await authService.login(email, password);
            
            setUser(sessionUser);
            setStatus('authenticated');
        } catch (error) {
            setStatus('unauthenticated');
            throw error; // On renvoie l'erreur pour que le formulaire l'affiche
        }
    };

    // 4. Optimisation des performances
    // useMemo évite que TOUS les composants re-rendent si le contenu n'a pas changé
    const value = useMemo(() => ({
        user,
        status,
        isAuthenticated: status === 'authenticated',
        isLoading: status === 'loading',
        login,
        logout,
        registerUser,
        refreshUser: checkAuth
    }), [user, status, checkAuth]);

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};


// LE HOOK PERSONNALISÉ POUR UTILISER LE CONTEXTE D'AUTHENTIFICATION
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth doit être utilisé à l'intérieur d'un AuthProvider");
    }
    return context;
};