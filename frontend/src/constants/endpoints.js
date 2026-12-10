export const API_ENDPOINTS = {
  AUTH: {
    REGISTER: '/auth/register',
    LOGIN: '/auth/login',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    ME: '/auth/me',
  },
  CHANNELS: {
    LIST: '/channels',
    CONNECT: '/channels/connect',
    SYNC: (id) => `/channels/${id}/sync`,
    DELETE: (id) => `/channels/${id}`,
  },
  ANALYTICS: {
    OVERVIEW: '/analytics/overview',
    CHANNEL: '/analytics/channel',
    GROWTH: '/analytics/growth',
  },
  VIDEOS: {
    LIST: '/videos',
    DETAIL: (id) => `/videos/${id}`,
    COMPARE: '/videos/compare',
  },
  RECOMMENDATIONS: {
    LIST: '/recommendations',
    GENERATE: '/recommendations/generate',
    SAVE: (id) => `/recommendations/${id}/save`,
  },
  AUDIENCE: {
    OVERVIEW: '/audience/overview',
    SENTIMENT: '/audience/sentiment',
    TOPICS: '/audience/topics',
  },
  COMPETITORS: {
    LIST: '/competitors',
    ADD: '/competitors',
    DELETE: (id) => `/competitors/${id}`,
  },
  REPORTS: {
    LIST: '/reports',
    GENERATE: '/reports/generate',
  },
  CONTENT_IDEAS: {
    LIST: '/content-ideas',
    CREATE: '/content-ideas',
    UPDATE: (id) => `/content-ideas/${id}`,
    DELETE: (id) => `/content-ideas/${id}`,
  },
};
