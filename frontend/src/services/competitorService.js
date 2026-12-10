import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { COMPETITOR_TOPIC_GAPS, DEMO_COMPETITORS } from '../data/recommendationsDemo';

export const competitorService = {
  getCompetitors() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.COMPETITORS.LIST),
      async () => ({ competitors: DEMO_COMPETITORS, gaps: COMPETITOR_TOPIC_GAPS })
    );
  },

  addCompetitor(payload) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.COMPETITORS.ADD, payload),
      async () => ({ id: `comp_${Date.now()}`, ...payload, privateMetricsAvailable: false })
    );
  },

  deleteCompetitor(id) {
    return withDemoFallback(
      () => api.delete(API_ENDPOINTS.COMPETITORS.DELETE(id)),
      async () => ({ id, deleted: true })
    );
  },
};
