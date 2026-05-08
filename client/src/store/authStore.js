import { create } from 'zustand';
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

export const useAuthStore = create((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,

  // Check if user is logged in on app load
  checkAuth: async () => {
    try {
      const res = await api.get('/auth/me');
      set({ user: res.data.user, isAuthenticated: true, isLoading: false });
    } catch {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  // Register with email + mobile + password + name
  register: async (data) => {
    try {
      set({ error: null });
      const res = await api.post('/auth/register', data);
      set({ user: res.data.user, isAuthenticated: true });
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed';
      set({ error: message });
      return { success: false, message };
    }
  },

  // Login with (email OR mobile) + password
  login: async (data) => {
    try {
      set({ error: null });
      const res = await api.post('/auth/login', data);
      set({ user: res.data.user, isAuthenticated: true });
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      set({ error: message });
      return { success: false, message };
    }
  },

  // Logout
  logout: async () => {
    try {
      await api.post('/auth/logout');
      set({ user: null, isAuthenticated: false });
    } catch (err) {
      console.error('Logout error:', err);
    }
  },

  // Update profile (name, photo, dob)
  updateProfile: async (data) => {
    try {
      set({ error: null });
      const res = await api.put('/auth/profile', data);
      set({ user: res.data.user });
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Update failed';
      set({ error: message });
      return { success: false, message };
    }
  },

  // Forgot password
  forgotPassword: async (data) => {
    try {
      set({ error: null });
      const res = await api.post('/auth/forgot-password', data);
      return { success: true, message: res.data.message };
    } catch (err) {
      const message = err.response?.data?.message || 'Request failed';
      set({ error: message });
      return { success: false, message };
    }
  },

  // Reset password
  resetPassword: async (data) => {
    try {
      set({ error: null });
      await api.post('/auth/reset-password', data);
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'Reset failed';
      set({ error: message });
      return { success: false, message };
    }
  },

  clearError: () => set({ error: null }),
}));
