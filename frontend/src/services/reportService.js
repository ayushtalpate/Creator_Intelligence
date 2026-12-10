import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { DEMO_REPORTS } from '../data/recommendationsDemo';

export const reportService = {
  getReports() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.REPORTS.LIST),
      async () => DEMO_REPORTS
    );
  },

  generateReport(payload) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.REPORTS.GENERATE, payload),
      async () => ({
        id: `rep_${Date.now()}`,
        status: 'Ready',
        generatedAt: new Date().toISOString(),
        ...payload,
      })
    );
  },
};
