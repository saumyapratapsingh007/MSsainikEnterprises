export interface AnalyticsService {
  trackEvent(): void;
  trackPageView(): void;
}

export const analyticsService: AnalyticsService = {
  trackEvent() {
    throw new Error("Analytics service is not implemented.");
  },
  trackPageView() {
    throw new Error("Analytics service is not implemented.");
  },
};
