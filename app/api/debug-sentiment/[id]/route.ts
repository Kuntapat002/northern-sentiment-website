import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const attractionId = Number.parseInt(params.id)

    if (isNaN(attractionId)) {
      return NextResponse.json({ success: false, error: "Invalid attraction ID" }, { status: 400 })
    }

    const db = getDatabase()

    // Get attraction basic info
    const attractionQuery = "SELECT id, title FROM attractions WHERE id = ?"
    const attractionRow = db.prepare(attractionQuery).get(attractionId) as any

    // Get reviews count by sentiment
    const reviewsQuery = `
      SELECT 
        predicted_sentiment,
        COUNT(*) as count
      FROM reviews 
      WHERE attraction_id = ?
      GROUP BY predicted_sentiment
    `
    const reviewRows = db.prepare(reviewsQuery).all(attractionId) as any[]

    // Get sentiment stats
    const statsQuery = `
      SELECT * FROM sentiment_stats WHERE attraction_id = ?
    `
    const statsRow = db.prepare(statsQuery).get(attractionId) as any

    return NextResponse.json({
      success: true,
      data: {
        attraction: attractionRow || null,
        reviewCounts: reviewRows,
        sentimentStats: statsRow || null,
        debug: {
          attractionId,
          hasAttraction: !!attractionRow,
          reviewsCount: reviewRows.length,
          hasStats: !!statsRow,
        },
      },
    })
  } catch (error) {
    console.error("Debug sentiment error:", error)
    return NextResponse.json({ success: false, error: "Debug failed" }, { status: 500 })
  }
}
