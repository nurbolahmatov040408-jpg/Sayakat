export type FeedbackKind = 'suggestion' | 'bug' | 'question' | 'thanks';

export interface FeedbackItem {
  id: string;
  createdAt: string;
  rating: number;
  kind: FeedbackKind;
  message: string;
  contact: string;
  page: string;
  lang: string;
  routeId: string | null;
}
