import { api, BASE_URL } from './api';
import { authService } from './authService';

export const healthService = {
    async getDailyTip() {
        const token = authService.getToken();
        if (!token) return "Stay positive and healthy today! ✨";
        
        try {
            const response = await fetch(`${BASE_URL}/health/tip`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            if (!response.ok) throw new Error('Failed to fetch tip');
            return await response.text();
        } catch (error) {
            return "Remember to stay hydrated! 💧";
        }
    },

    async getUserDailyLogs() {
        const token = authService.getToken();
        if (!token) return [];
        return await api.get('/health/daily-logs', token);
    },

    async getUserCycles() {
        const token = authService.getToken();
        if (!token) return [];
        return await api.get('/health/cycles', token);
    },

    async logDaily(data: { symptoms: string[], intensity: string | null, notes: string }) {
        const token = authService.getToken();
        if (!token) throw new Error('Not authenticated');

        return await api.post('/health/daily', {
            logDate: new Date().toISOString().split('T')[0],
            symptoms: data.symptoms,
            intensity: data.intensity,
            notes: data.notes
        }, token);
    },

    async logHabits(data: { waterIntake?: number, sleepHours?: number, exercise?: boolean }) {
        const token = authService.getToken();
        if (!token) throw new Error('Not authenticated');

        return await api.post('/health/daily', {
            logDate: new Date().toISOString().split('T')[0],
            ...data
        }, token);
    }
};
