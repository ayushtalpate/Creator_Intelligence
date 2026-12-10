import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { DEMO_VIDEOS } from '../data/videosDemo';

export const videoService = {
  getVideos(params = {}) {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.VIDEOS.LIST, { params }),
      async () => DEMO_VIDEOS
    );
  },

  getVideoById(id) {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.VIDEOS.DETAIL(id)),
      async () => DEMO_VIDEOS.find((v) => v.id === id) || null
    );
  },

  compareVideos(ids = []) {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.VIDEOS.COMPARE, { params: { ids: ids.join(',') } }),
      async () => DEMO_VIDEOS.filter((v) => ids.includes(v.id))
    );
  },
};
