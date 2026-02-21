import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import { calculateWeightedScore, determineTier, interpolateSentimentBreakdown } from "@/lib/sentiment-utils"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const attractionId = Number.parseInt(params.id)

    if (isNaN(attractionId)) {
      return NextResponse.json({ success: false, error: "Invalid attraction ID" }, { status: 400 })
    }

    const db = getDatabase()

    // Get attraction details with sentiment stats - SQLite mapping
    const attractionQuery = `
      SELECT 
        a.id,
        a.title,
        a.image_link,
        a.about,
        a.location,
        a.opening_hours,
        a.contact,
        a.category,
        ss.total_reviews as total_reviews,
        ss.avg_sentiment_score as avg_sentiment_score,
        ss.positive_percentage as positive_percentage
      FROM attractions a
      LEFT JOIN sentiment_stats ss ON a.id = ss.attraction_id
      WHERE a.id = ?
    `

    const attractionRow = db.prepare(attractionQuery).get(attractionId) as any

    if (!attractionRow) {
      return NextResponse.json({ success: false, error: "Attraction not found" }, { status: 404 })
    }

    // Calculate better scores
    const sentiment_score = calculateWeightedScore(attractionRow.avg_sentiment_score || 0, attractionRow.total_reviews || 0);
    const tier = determineTier(sentiment_score);
    const breakdown = interpolateSentimentBreakdown(attractionRow.avg_sentiment_score || 0);

    // Patch missing fields for UI compatibility
    const attraction = {
      ...attractionRow,
      description: attractionRow.about || "No description available in the SQLite database.",
      category: attractionRow.category || "Attraction",
      location: attractionRow.location || "Chiang Mai",
      opening_hours: attractionRow.opening_hours || "Contact for hours",
      contact_phone: attractionRow.contact || "N/A",
      website_url: "",
      image_url: attractionRow.image_link || "/placeholder.svg?height=400&width=600",
      sentiment_score,
      tier,
      ...breakdown,
      review_count: attractionRow.total_reviews || 0
    }

    // Get sample reviews for each sentiment category - SQLite uses RANDOM() instead of RAND()
    const reviewsQuery = `
      SELECT 
        id,
        text_review,
        predicted_sentiment,
        source
      FROM reviews 
      WHERE attraction_id = ?
      ORDER BY RANDOM()
      LIMIT 20
    `

    console.log("Executing SQLite reviews query:", reviewsQuery)

    const reviewRows = db.prepare(reviewsQuery).all(attractionId) as any[]

    // Group reviews by sentiment
    const reviewsBySentiment = reviewRows.reduce((acc: any, review: any) => {
      if (!acc[review.predicted_sentiment]) {
        acc[review.predicted_sentiment] = []
      }
      acc[review.predicted_sentiment].push(review)
      return acc
    }, {})

    // Get sample reviews (max 2 per sentiment)
    const sampleReviews = Object.keys(reviewsBySentiment).reduce((acc: any, sentiment) => {
      acc[sentiment] = reviewsBySentiment[sentiment].slice(0, 2)
      return acc
    }, {})

    const result = {
      ...attraction,
      sampleReviews,
    }

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error("Error fetching attraction details:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch attraction details" }, { status: 500 })
  }
}
