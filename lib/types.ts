export interface Attraction {
  id: number
  title: string
  description: string
  category: string
  location: string
  opening_hours: string
  contact_phone: string
  website_url: string
  image_url: string
  tier: "S" | "A" | "B" | "C" | "D"
  sentiment_score: number
  total_reviews: number
  created_at: string
  updated_at: string
  very_positive_percentage?: number
  positive_percentage?: number
  neutral_percentage?: number
  negative_percentage?: number
  very_negative_percentage?: number
  review_count?: number
}

export interface Review {
  id: number
  attraction_id: number
  source: "Google Maps" | "TripAdvisor" | "Other"
  text_review: string
  predicted_sentiment: "Very positive" | "Positive" | "Neutral" | "Negative" | "Very negative"
  review_date: string
  created_at: string
}

export interface SentimentStats {
  id: number
  attraction_id: number
  very_positive_count: number
  positive_count: number
  neutral_count: number
  negative_count: number
  very_negative_count: number
  total_count: number
  very_positive_percentage: number
  positive_percentage: number
  neutral_percentage: number
  negative_percentage: number
  very_negative_percentage: number
  updated_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  pagination?: {
    total: number
    limit: number
    offset: number
    hasMore: boolean
  }
}
