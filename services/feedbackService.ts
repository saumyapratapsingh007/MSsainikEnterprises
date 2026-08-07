export interface FeedbackService {
  submitFeedback(): Promise<void>;
}

export const feedbackService: FeedbackService = {
  async submitFeedback() {
    throw new Error("Feedback service is not implemented.");
  },
};
