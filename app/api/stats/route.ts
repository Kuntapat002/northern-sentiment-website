import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import { calculateWeightedScore, determineTier } from "@/lib/sentiment-utils"

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase()

    // Get all attraction stats to calculate weighted scores and tiers
    const allStatsQuery = `
      SELECT 
        avg_sentiment_score,
        total_reviews
      FROM sentiment_stats
    `
    const allStats = db.prepare(allStatsQuery).all() as any[]
    
    let totalAttractions = allStats.length
    let totalReviews = 0
    let sumWeightedScores = 0
    const tierCounts = {
      s_tier_count: 0,
      a_tier_count: 0,
      b_tier_count: 0,
      c_tier_count: 0,
      d_tier_count: 0
    }

    allStats.forEach(row => {
      totalReviews += row.total_reviews || 0
      const score = calculateWeightedScore(row.avg_sentiment_score || 0, row.total_reviews || 0)
      sumWeightedScores += score
      const tier = determineTier(score)
      tierCounts[`${tier.toLowerCase()}_tier_count` as keyof typeof tierCounts]++
    })

    const avgSentimentScore = totalAttractions > 0 ? sumWeightedScores / totalAttractions : 0

    const overview = {
      total_attractions: totalAttractions,
      total_reviews: totalReviews,
      avg_sentiment_score: Math.round(avgSentimentScore * 10) / 10,
      ...tierCounts
    }

    // SQLite doesn't have categories in attractions, so we'll mock it
    const categoryRows = [
      { category: "Attraction", count: overview.total_attractions, avg_sentiment: overview.avg_sentiment_score }
    ]

    // Get sentiment distribution across all reviews - SQLite ordering
    const sentimentQuery = `
      SELECT 
        predicted_sentiment,
        COUNT(*) as count,
        (COUNT(*) * 100.0 / (SELECT COUNT(*) FROM reviews)) as percentage
      FROM reviews 
      GROUP BY predicted_sentiment
      ORDER BY CASE predicted_sentiment
        WHEN 'Very positive' THEN 1
        WHEN 'Positive' THEN 2
        WHEN 'Neutral' THEN 3
        WHEN 'Negative' THEN 4
        WHEN 'Very negative' THEN 5
        ELSE 6
      END
    `

    const sentimentRows = db.prepare(sentimentQuery).all()

    return NextResponse.json({
      success: true,
      data: {
        overview: overview,
        categories: categoryRows,
        sentimentDistribution: sentimentRows,
      },
    })
  } catch (error) {
    console.error("Error fetching statistics:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch statistics" }, { status: 500 })
  }
}
