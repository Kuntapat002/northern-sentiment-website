/**
 * Sentiment calculation utilities for Chiang Mai SentimentScout
 */

// Global constants based on database analysis
const GLOBAL_MEAN_SCORE = 3.82; // C
const CONFIDENCE_WEIGHT = 15;   // m (Number of reviews to reach "average" confidence)
const MIN_SCORE = 1.0;
const MAX_SCORE = 5.0;

/**
 * Calculates a weighted sentiment score (Bayesian Average)
 * This prevents attractions with very few reviews from unfairly dominating the top or bottom.
 * 
 * Formula: (v * R + m * C) / (v + m)
 * v = number of reviews
 * R = average score of the attraction
 * m = weight (confidence)
 * C = global mean score
 */
export function calculateWeightedScore(avgScore: number, reviewCount: number): number {
  const v = reviewCount;
  const R = avgScore;
  const m = CONFIDENCE_WEIGHT;
  const C = GLOBAL_MEAN_SCORE;

  const weightedAverage = (v * R + m * C) / (v + m);
  
  // Normalize to 0-100 scale
  // ((W - MIN) / (MAX - MIN)) * 100
  const normalizedScore = ((weightedAverage - MIN_SCORE) / (MAX_SCORE - MIN_SCORE)) * 100;
  
  return Math.round(normalizedScore * 10) / 10; // Round to 1 decimal place
}

/**
 * Determines the tier based on the normalized weighted score
 */
export function determineTier(score: number): "S" | "A" | "B" | "C" | "D" {
  if (score >= 80) return "S";
  if (score >= 70) return "A";
  if (score >= 55) return "B";
  if (score >= 40) return "C";
  return "D";
}

/**
 * Provides a mock breakdown of sentiment percentages based on the average score
 * Since the SQLite database currently lacks detailed counts, we interpolate them.
 */
export function interpolateSentimentBreakdown(avgScore: number) {
  // Normalize score to 0-1 range
  const normalized = (avgScore - MIN_SCORE) / (MAX_SCORE - MIN_SCORE);
  
  // Very rough heuristic for distribution
  return {
    very_positive_percentage: Math.round(Math.pow(normalized, 2) * 100 * 0.7),
    positive_percentage: Math.round(normalized * 100 * 0.2),
    neutral_percentage: Math.round((1 - Math.abs(normalized - 0.5) * 2) * 10),
    negative_percentage: Math.round(Math.pow(1 - normalized, 2) * 100 * 0.1),
    very_negative_percentage: Math.round(Math.pow(1 - normalized, 3) * 100 * 0.05),
  };
}
