import { NextResponse } from "next/server"
import type { NextRequest } from "next/server" // Declare the NextRequest variable

const mockAttractions = [
  {
    id: 1,
    title: "Doi Inthanon National Park",
    description:
      "Experience the best of Chiang Mai with a visit to Doi Inthanon National Park, the highest point in Thailand. Embark on an exciting journey filled with nature, culture, temples and stunning views.",
    tier: "S",
    category: "Nature",
    location: "Chom Thong District, Chiang Mai",
    opening_hours: "6:00 AM - 6:00 PM",
    contact_phone: "+66 53 286 728",
    website_url: "https://www.dnp.go.th",
    image_url: "/placeholder.svg?height=200&width=300",
    sentiment_score: 95,
    total_reviews: 2847,
    very_positive_percentage: 45,
    positive_percentage: 35,
    neutral_percentage: 15,
    negative_percentage: 4,
    very_negative_percentage: 1,
    review_count: 2847,
  },
  {
    id: 2,
    title: "Tha Phae Walking Street",
    description:
      "Thapae Walking Street is the most famous and largest walking street in Chiang Mai. It sells local products, accessories, clothes, souvenirs, bags, scarves, fashion products, and local food.",
    tier: "S",
    category: "Markets",
    location: "Tha Phae Road, Chiang Mai",
    opening_hours: "6:00 PM - 12:00 AM (Sunday only)",
    contact_phone: "+66 53 248 604",
    website_url: "https://www.chiangmai-tourism.com",
    image_url: "/placeholder.svg?height=200&width=300",
    sentiment_score: 92,
    total_reviews: 1923,
    very_positive_percentage: 42,
    positive_percentage: 38,
    neutral_percentage: 12,
    negative_percentage: 6,
    very_negative_percentage: 2,
    review_count: 1923,
  },
  {
    id: 3,
    title: "Wat Phra Singh",
    description:
      "A Buddhist temple in Chiang Mai, Thailand. It is a royal temple of the highest grade, a status it shares with only six other temples.",
    tier: "A",
    category: "Temples",
    location: "Sam Lan Road, Phra Singh, Mueang Chiang Mai",
    opening_hours: "6:00 AM - 6:00 PM",
    contact_phone: "+66 53 281 297",
    website_url: "https://www.watphrasingh.org",
    image_url: "/placeholder.svg?height=200&width=300",
    sentiment_score: 88,
    total_reviews: 3156,
    very_positive_percentage: 38,
    positive_percentage: 40,
    neutral_percentage: 15,
    negative_percentage: 5,
    very_negative_percentage: 2,
    review_count: 3156,
  },
]

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = Number.parseInt(searchParams.get("limit") || "50")
  const offset = Number.parseInt(searchParams.get("offset") || "0")

  return NextResponse.json({
    success: true,
    data: mockAttractions,
    pagination: {
      total: mockAttractions.length,
      limit,
      offset,
      hasMore: false,
    },
  })
}
