import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('creatorpulse_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;
    if (status === 401) {
      window.dispatchEvent(new CustomEvent('creatorpulse:unauthorized'));
    }
    const normalizedError = {
      status: status || 0,
      message:
        error?.response?.data?.message ||
        error?.message ||
        'Unable to reach CreatorPulse backend service.',
      details: error?.response?.data || null,
    };
    return Promise.reject(normalizedError);
  }
);

export const shouldUseDemoFallback = () => {
  const hasJwt = Boolean(localStorage.getItem('creatorpulse_access_token'));
  return !hasJwt && import.meta.env.VITE_DEMO_MODE !== 'false';
};

export async function withDemoFallback(requestFn, demoFactory) {
  if (shouldUseDemoFallback()) {
    return { data: await demoFactory(), isDemo: true };
  }
  try {
    const response = await requestFn();
    return { data: response.data, isDemo: false };
  } catch (err) {
    if (import.meta.env.VITE_DEMO_MODE !== 'false' && err.status === 0) {
      return { data: await demoFactory(), isDemo: true };
    }
    throw err;
  }
}

export default api;
