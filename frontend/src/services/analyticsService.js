import api, { withDemoFallback } from './api';
import { API_ENDPOINTS } from '../constants/endpoints';
import {
  CATEGORY_PERFORMANCE,
  CHANNEL_ANALYTICS_SUMMARY,
  DASHBOARD_INSIGHTS,
  KPI_BY_RANGE,
  PERFORMANCE_SERIES,
  SUBSCRIBER_FLOW_SERIES,
  TRAFFIC_SOURCES,
} from '../data/analyticsDemo';

export const analyticsService = {
  getOverview(range = '30d') {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.ANALYTICS.OVERVIEW, { params: { range } }),
      async () => ({
        kpis: KPI_BY_RANGE[range] || KPI_BY_RANGE['30d'],
        series: PERFORMANCE_SERIES[range] || PERFORMANCE_SERIES['30d'],
        insights: DASHBOARD_INSIGHTS,
      })
    );
  },

  getChannelAnalytics(range = '30d') {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.ANALYTICS.CHANNEL, { params: { range } }),
      async () => ({
        summary: CHANNEL_ANALYTICS_SUMMARY[range] || CHANNEL_ANALYTICS_SUMMARY['30d'],
        series: PERFORMANCE_SERIES[range] || PERFORMANCE_SERIES['30d'],
        subscriberFlow: SUBSCRIBER_FLOW_SERIES,
        trafficSources: TRAFFIC_SOURCES,
        categoryPerformance: CATEGORY_PERFORMANCE,
      })
    );
  },

  getGrowth(range = '1y') {
    return withDemoFallback(
      () => api.get(API_ENDPOINTS.ANALYTICS.GROWTH, { params: { range } }),
      async () => PERFORMANCE_SERIES[range] || PERFORMANCE_SERIES['1y']
    );
  },
};
