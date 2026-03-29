import { create } from 'zustand';
import api from '../lib/axios';

export const useAuthStore = create((set, get) => ({
    user: null, // We'll store role and id here when decoded
    isAuthenticated: false,
    
    setUser: (userData) => {
        set({ user: userData, isAuthenticated: true });
    },
    
    logout: async () => {
        try {
            await api.post('/auth/logout');
            set({ user: null, isAuthenticated: false });
        } catch (error) {
            console.error('Logout failed', error);
        }
    },
}));
