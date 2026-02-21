"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, Globe, Phone, ArrowLeft, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { SentimentChart } from "./sentiment-chart"
import { ReviewSamples } from "./review-samples"
import type { Attraction, Review } from "@/lib/types"

const tierColors = {
  S: "bg-gradient-to-r from-yellow-400 to-orange-500",
  A: "bg-gradient-to-r from-green-400 to-blue-500",
  B: "bg-gradient-to-r from-blue-400 to-purple-500",
  C: "bg-gradient-to-r from-purple-400 to-pink-500",
  D: "bg-gradient-to-r from-red-400 to-red-600",
}

interface AttractionDetailsProps {
  attractionId?: string
}

// Mock data with guaranteed sentiment values
const mockAttraction = {
  id: 1,
  title: "Doi Inthanon National Park",
  tier: "S" as const,
  category: "Nature",
  description:
    "Doi Inthanon National Park is home to Thailand's highest peak and offers breathtaking mountain scenery, waterfalls, and diverse wildlife. The park features beautiful hiking trails, hill tribe villages, and the famous twin pagodas built to honor the King and Queen of Thailand.",
  image_url: "/placeholder.svg?height=400&width=600",
  location: "Chom Thong District, Chiang Mai",
  opening_hours: "6:00 AM - 6:00 PM",
  website_url: "https://www.dnp.go.th",
  contact_phone: "+66 53 286 728",
  sentiment_score: 95,
  total_reviews: 100,
  very_positive_percentage: 45,
  positive_percentage: 35,
  neutral_percentage: 15,
  negative_percentage: 4,
  very_negative_percentage: 1,
  review_count: 100,
}

const mockReviews = [
  {
    id: 1,
    attraction_id: 1,
    source: "Google Maps" as const,
    text_review:
      "Absolutely breathtaking! The views from the summit are incredible and the twin pagodas are stunning. The drive up is scenic and there are plenty of hiking trails. A must-visit when in Chiang Mai!",
    predicted_sentiment: "Very positive" as const,
    review_date: "2024-01-15",
    created_at: "2024-01-15T10:00:00Z",
  },
  {
    id: 2,
    attraction_id: 1,
    source: "TripAdvisor" as const,
    text_review:
      "Great national park with beautiful waterfalls and mountain views. The weather can be quite cool at the top, so bring a jacket. Worth the trip for nature lovers.",
    predicted_sentiment: "Positive" as const,
    review_date: "2024-01-10",
    created_at: "2024-01-10T14:30:00Z",
  },
  {
    id: 3,
    attraction_id: 1,
    source: "Google Maps" as const,
    text_review:
      "Nice place to visit but can get quite crowded during peak season. The entrance fee is reasonable and there are decent facilities. Good for a day trip.",
    predicted_sentiment: "Neutral" as const,
    review_date: "2024-01-08",
    created_at: "2024-01-08T16:45:00Z",
  },
  {
    id: 4,
    attraction_id: 1,
    source: "TripAdvisor" as const,
    text_review:
      "The road to get there is quite winding and can be challenging for some drivers. Limited parking space and can be very busy on weekends.",
    predicted_sentiment: "Negative" as const,
    review_date: "2024-01-05",
    created_at: "2024-01-05T09:15:00Z",
  },
]

export function AttractionDetails({ attractionId: propAttractionId }: AttractionDetailsProps) {
  const params = useParams()
  const attractionId = propAttractionId || (params?.id as string)

  // State management
  const [attraction, setAttraction] = useState<Attraction | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [debugInfo, setDebugInfo] = useState<string>("")

  // Data fetching function
  const fetchAttractionData = async () => {
    if (!attractionId) {
      setError("No attraction ID provided")
      setIsLoading(false)
      return
    }

    try {
      setIsLoading(true)
      setError(null)
      setDebugInfo("Starting data fetch...")

      // Always use mock data for now to test the chart
      console.log("Using mock data for testing")
      setDebugInfo("Using mock data for testing")
      setAttraction(mockAttraction as Attraction)
      setReviews(mockReviews as Review[])
    } catch (err) {
      console.error("Error fetching attraction data:", err)
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch data when component mounts or attractionId changes
  useEffect(() => {
    fetchAttractionData()
  }, [attractionId])

  // Loading state
  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-orange-400 mr-3" />
          <span className="text-gray-400 text-lg">Loading attraction details...</span>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="text-white hover:text-orange-400 mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Tier List
          </Button>
        </Link>

        <Alert className="bg-red-900/20 border-red-900/50">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-red-200">
            {error}
            <Button variant="outline" size="sm" onClick={fetchAttractionData} className="ml-4 bg-transparent">
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  // No attraction found
  if (!attraction) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Link href="/">
          <Button variant="ghost" className="text-white hover:text-orange-400 mb-6">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Tier List
          </Button>
        </Link>

        <div className="text-center py-12">
          <p className="text-gray-400 text-lg">Attraction not found.</p>
        </div>
      </div>
    )
  }

  // Prepare sentiment data for chart - ensure exact key matching
  const sentimentData = {
    "Very Positive": attraction.very_positive_percentage || 0,
    Positive: attraction.positive_percentage || 0,
    Neutral: attraction.neutral_percentage || 0,
    Negative: attraction.negative_percentage || 0,
    "Very Negative": attraction.very_negative_percentage || 0,
  }

  console.log("Prepared sentiment data for chart:", sentimentData)

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="text-white hover:text-orange-400 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Tier List
        </Button>
      </Link>

      {/* Debug Info */}
      {debugInfo && (
        <Alert className="bg-blue-900/20 border-blue-900/50 mb-6">
          <AlertDescription className="text-blue-200">Debug: {debugInfo}</AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className={`w-16 h-16 rounded-lg ${tierColors[attraction.tier]} flex items-center justify-center`}>
              <span className="text-2xl font-bold text-white">{attraction.tier}</span>
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">{attraction.title}</h1>
              <div className="flex items-center gap-2 mt-2">
                <Badge className={`${tierColors[attraction.tier]} text-white font-bold`}>{attraction.tier}-Tier</Badge>
                <Badge variant="secondary" className="bg-gray-700 text-white">
                  {attraction.category}
                </Badge>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-0">
              <div className="p-6">
                <Image
                  src={attraction.image_url || "/placeholder.svg?height=400&width=600"}
                  alt={attraction.title}
                  width={600}
                  height={400}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">About This Attraction</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-300 leading-relaxed">{attraction.description}</p>
            </CardContent>
          </Card>

          {/* Debug Raw Data */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Debug: Raw Sentiment Data</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="text-gray-300 text-sm bg-gray-900 p-4 rounded overflow-x-auto">
                {JSON.stringify(sentimentData, null, 2)}
              </pre>
            </CardContent>
          </Card>

          {/* Sentiment Analysis */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Sentiment Analysis Breakdown</CardTitle>
              <p className="text-gray-400">
                Based on {(attraction.review_count || attraction.total_reviews || 0).toLocaleString()} visitor reviews
              </p>
            </CardHeader>
            <CardContent>
              <SentimentChart data={sentimentData} />
            </CardContent>
          </Card>

          {/* Sample Reviews */}
          <ReviewSamples reviews={reviews} />
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Practical Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {attraction.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-orange-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Location</p>
                    <p className="text-gray-400 text-sm">{attraction.location}</p>
                  </div>
                </div>
              )}

              {attraction.opening_hours && (
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-orange-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Opening Hours</p>
                    <p className="text-gray-400 text-sm">{attraction.opening_hours}</p>
                  </div>
                </div>
              )}

              {attraction.website_url && (
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-orange-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Website</p>
                    <a
                      href={attraction.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-400 text-sm hover:underline"
                    >
                      Visit Official Site
                    </a>
                  </div>
                </div>
              )}

              {attraction.contact_phone && (
                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-orange-400 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">Contact</p>
                    <p className="text-gray-400 text-sm">{attraction.contact_phone}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
