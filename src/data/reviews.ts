export interface CustomerReview {
  id: string;
  author: string;
  trip: string;
  quote: string;
  date?: string;
}

/**
 * Intentionally empty until verified customer reviews are supplied by TSM Travels.
 * The ReviewsSection component stays hidden while this array is empty.
 */
export const REVIEWS: CustomerReview[] = [];
