import api from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { DEMO_USER } from '../data/channelDemo';

export const authService = {
  async login({ email, password }) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, { email, password });
      return {
        token: response.data.token || response.data.accessToken,
        user: response.data.user,
        isDemo: false,
      };
    } catch (err) {
      if (import.meta.env.VITE_DEMO_MODE !== 'false' && err.status === 0) {
        return {
          token: null,
          user: { ...DEMO_USER, email: email || DEMO_USER.email },
          isDemo: true,
        };
      }
      throw err;
    }
  },

  async register({ fullName, email, password }) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, {
        fullName,
        email,
        password,
      });
      return {
        token: response.data.token || response.data.accessToken,
        user: response.data.user,
        isDemo: false,
      };
    } catch (err) {
      if (import.meta.env.VITE_DEMO_MODE !== 'false' && err.status === 0) {
        return {
          token: null,
          user: {
            ...DEMO_USER,
            name: fullName || DEMO_USER.name,
            email: email || DEMO_USER.email,
            avatarInitials: (fullName || 'AM')
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2)
              .toUpperCase(),
          },
          isDemo: true,
        };
      }
      throw err;
    }
  },

  async forgotPassword(email) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
      return response.data;
    } catch (err) {
      if (import.meta.env.VITE_DEMO_MODE !== 'false' && err.status === 0) {
        return { sent: true, demo: true };
      }
      throw err;
    }
  },

  async resetPassword({ token, password }) {
    try {
      const response = await api.post(API_ENDPOINTS.AUTH.RESET_PASSWORD, {
        token,
        password,
      });
      return response.data;
    } catch (err) {
      if (import.meta.env.VITE_DEMO_MODE !== 'false' && err.status === 0) {
        return { reset: true, demo: true };
      }
      throw err;
    }
  },
};
