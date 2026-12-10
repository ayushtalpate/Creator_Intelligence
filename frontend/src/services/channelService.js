import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import { DEMO_CHANNELS } from '../data/channelDemo';

export const channelService = {
  getChannels() {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.CHANNELS.LIST),
      async () => DEMO_CHANNELS
    );
  },

  connectChannel(payload) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.CHANNELS.CONNECT, payload),
      async () => ({ id: `ch_${Date.now()}`, ...payload, status: 'connected' })
    );
  },

  syncChannel(id) {
    return withDemoFallback(
      () => api.post(API_ENDPOINTS.CHANNELS.SYNC(id)),
      async () => ({ id, lastSyncedAt: new Date().toISOString(), status: 'connected' })
    );
  },

  disconnectChannel(id) {
    return withDemoFallback(
      () => api.delete(API_ENDPOINTS.CHANNELS.DELETE(id)),
      async () => ({ id, disconnected: true })
    );
  },
};
