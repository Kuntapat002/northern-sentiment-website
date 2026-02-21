import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const attractionId = Number.parseInt(id)
    const { searchParams } = new URL(request.url)
    const sentiment = searchParams.get("sentiment")
    const limit = Number.parseInt(searchParams.get("limit") || "20")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    if (isNaN(attractionId)) {
      return NextResponse.json({ success: false, error: "Invalid attraction ID" }, { status: 400 })
    }

    const db = getDatabase()

    let query = `
      SELECT 
        id,
        source,
        text_review,
        predicted_sentiment
      FROM reviews 
      WHERE attraction_id = ?
    `

    const queryParams: any[] = [attractionId]

    if (sentiment && sentiment !== "all") {
      query += " AND predicted_sentiment = ?"
      queryParams.push(sentiment)
    }

    query += ` LIMIT ${limit} OFFSET ${offset}`

    console.log("Executing SQLite reviews query:", query)
    console.log("With parameters:", queryParams)

    const rows = db.prepare(query).all(...queryParams) as any[]

    // Patch missing fields
    const patchedRows = rows.map(row => ({
      ...row,
      review_date: new Date().toISOString().split('T')[0], // Placeholder date
      created_at: new Date().toISOString()
    }))

    // Get total count
    let countQuery = "SELECT COUNT(*) as total FROM reviews WHERE attraction_id = ?"
    const countParams = [attractionId]

    if (sentiment && sentiment !== "all") {
      countQuery += " AND predicted_sentiment = ?"
      countParams.push(sentiment)
    }

    const countResult = db.prepare(countQuery).get(...countParams) as { total: number }
    const total = countResult.total

    return NextResponse.json({
      success: true,
      data: patchedRows,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch reviews" }, { status: 500 })
  }
}
