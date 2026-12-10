import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { DEMO_AUDIENCE } from '../data/recommendationsDemo';

export const audienceService = {
  getOverview() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.AUDIENCE.OVERVIEW),
      async () => DEMO_AUDIENCE.overview
    );
  },

  getSentiment() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.AUDIENCE.SENTIMENT),
      async () => DEMO_AUDIENCE.sentiment
    );
  },

  getTopics() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.AUDIENCE.TOPICS),
      async () => ({
        topics: DEMO_AUDIENCE.topics,
        questions: DEMO_AUDIENCE.questions,
        interests: DEMO_AUDIENCE.interests,
        aiSummary: DEMO_AUDIENCE.aiSummary,
      })
    );
  },
};
