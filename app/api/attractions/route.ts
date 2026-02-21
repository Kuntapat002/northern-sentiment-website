import { type NextRequest, NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"
import { calculateWeightedScore, determineTier } from "@/lib/sentiment-utils"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category")
    const tier = searchParams.get("tier")
    const search = searchParams.get("search")
    const sortBy = searchParams.get("sortBy") || "tier"
    const limit = Number.parseInt(searchParams.get("limit") || "50")
    const offset = Number.parseInt(searchParams.get("offset") || "0")

    const db = getDatabase()

    let query = `
      SELECT 
        a.id,
        a.title,
        a.image_link,
        a.about,
        a.location,
        a.opening_hours,
        a.contact,
        a.category,
        ss.total_reviews,
        ss.avg_sentiment_score,
        ss.positive_percentage
      FROM attractions a
      LEFT JOIN sentiment_stats ss ON a.id = ss.attraction_id
      WHERE 1=1
    `

    const params: any[] = []

    if (search) {
      query += " AND a.title LIKE ?"
      params.push(`%${search}%`)
    }

    if (category && category !== "All Categories" && category !== "all") {
      query += " AND a.category = ?"
      params.push(category)
    }

    // Fetch all for now since we need to calculate tiers in JS to filter by them properly
    // unless we duplicate the logic in SQL (which is messy for SQLite).
    // Given there are only 25 attractions, this is fine.
    const allRows = db.prepare(query).all(...params) as any[]

    // Process and calculate scores/tiers
    let processedRows = allRows.map(row => {
      const sentiment_score = calculateWeightedScore(row.avg_sentiment_score || 0, row.total_reviews || 0);
      const calculatedTier = determineTier(sentiment_score);
      
      return {
        ...row,
        description: row.about || "No description available in the SQLite database.",
        category: row.category || "Attraction", 
        location: row.location || "Chiang Mai",
        opening_hours: row.opening_hours || "Contact for hours",
        contact_phone: row.contact || "N/A",
        website_url: "",
        image_url: row.image_link || "/placeholder.svg?height=200&width=300",
        sentiment_score,
        tier: calculatedTier,
        very_positive_percentage: row.positive_percentage ? row.positive_percentage * 0.7 : 0,
        positive_percentage: row.positive_percentage ? row.positive_percentage * 0.3 : 0,
        neutral_percentage: 0,
        negative_percentage: 0,
        very_negative_percentage: 0,
        review_count: row.total_reviews || 0
      };
    });

    // Apply Tier filter if specified
    if (tier && tier !== "All Tiers" && tier !== "all") {
      const tierValue = tier.replace("-Tier", "");
      processedRows = processedRows.filter(row => row.tier === tierValue);
    }

    // Apply sorting
    switch (sortBy) {
      case "name":
        processedRows.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "sentiment":
        processedRows.sort((a, b) => b.sentiment_score - a.sentiment_score);
        break;
      case "reviews":
        processedRows.sort((a, b) => b.review_count - a.review_count);
        break;
      default: // tier
        const tierOrder = { 'S': 0, 'A': 1, 'B': 2, 'C': 3, 'D': 4 };
        processedRows.sort((a, b) => {
          if (tierOrder[a.tier as keyof typeof tierOrder] !== tierOrder[b.tier as keyof typeof tierOrder]) {
            return tierOrder[a.tier as keyof typeof tierOrder] - tierOrder[b.tier as keyof typeof tierOrder];
          }
          return b.sentiment_score - a.sentiment_score;
        });
    }

    const total = processedRows.length;
    const paginatedRows = processedRows.slice(offset, offset + limit);

    return NextResponse.json({
      success: true,
      data: paginatedRows,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total,
      },
    })
  } catch (error) {
    console.error("Error fetching attractions:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Failed to fetch attractions",
      },
      { status: 500 },
    )
  }
}
