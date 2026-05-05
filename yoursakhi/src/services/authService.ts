import { api } from './api';

let userToken: string | null = null;

export const authService = {
    async login(email: string, password: String) {
        const response = await api.post('/auth/login', { email, password });
        if (response.token) {
            userToken = response.token;
        }
        return response;
    },

    async register(userData: any) {
        const response = await api.post('/auth/register', userData);
        if (response.token) {
            userToken = response.token;
        }
        return response;
    },

    getToken() {
        return userToken;
    },

    logout() {
        userToken = null;
    }
};
