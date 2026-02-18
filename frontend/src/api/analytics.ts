import client from './client';
import type { AnalyticsStats } from '../types';

export const getAnalyticsStats = () =>
  client.get<AnalyticsStats>('/analytics/stats').then((r) => r.data);
