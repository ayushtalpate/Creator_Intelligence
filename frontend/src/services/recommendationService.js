import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { DEMO_CONTENT_IDEAS, DEMO_RECOMMENDATIONS } from '../data/recommendationsDemo';

export const recommendationService = {
  getRecommendations(filters = {}) {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.RECOMMENDATIONS.LIST, { params: filters }),
      async () => DEMO_RECOMMENDATIONS
    );
  },

  generateRecommendations(payload = {}) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.RECOMMENDATIONS.GENERATE, payload),
      async () => DEMO_RECOMMENDATIONS
    );
  },

  saveRecommendation(id) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.RECOMMENDATIONS.SAVE(id)),
      async () => ({ id, saved: true })
    );
  },

  getContentIdeas() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.CONTENT_IDEAS.LIST),
      async () => DEMO_CONTENT_IDEAS
    );
  },

  createContentIdea(payload) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.CONTENT_IDEAS.CREATE, payload),
      async () => ({ id: `idea_${Date.now()}`, ...payload, createdAt: new Date().toISOString() })
    );
  },

  updateContentIdea(id, payload) {
    return withDemoFallback(
      () => api.put(API_ENDPOINTS.CONTENT_IDEAS.UPDATE(id), payload),
      async () => ({ id, ...payload })
    );
  },

  deleteContentIdea(id) {
    return withDemoFallback(
      () => api.delete(API_ENDPOINTS.CONTENT_IDEAS.DELETE(id)),
      async () => ({ id, deleted: true })
    );
  },
};
