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
import type { Attraction, Review, ApiResponse } from "@/lib/types"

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

// Mock data for fallback - with realistic review counts
const mockAttraction = {
  id: 1,
  title: "Doi Inthanon National Park",
  tier: "S",
  category: "Nature",
  description:
    "Doi Inthanon National Park is home to Thailand's highest peak and offers breathtaking mountain scenery, waterfalls, and diverse wildlife. The park features beautiful hiking trails, hill tribe villages, and the famous twin pagodas built to honor the King and Queen of Thailand.",
  image_url: "/placeholder.svg?height=400&width=600",
  location: "Chom Thong District, Chiang Mai",
  opening_hours: "6:00 AM - 6:00 PM",
  website_url: "https://www.dnp.go.th",
  contact_phone: "+66 53 286 728",
  sentiment_score: 95,
  total_reviews: 2847,
  very_positive_percentage: 67.9,
  positive_percentage: 19.8,
  neutral_percentage: 3.7,
  negative_percentage: 3.7,
  very_negative_percentage: 4.9,
  review_count: 81, // Updated to match the image
}

const mockReviews = [
  {
    id: 1,
    attraction_id: 1,
    source: "Google Maps",
    text_review:
      "Absolutely breathtaking! The views from the summit are incredible and the twin pagodas are stunning. The drive up is scenic and there are plenty of hiking trails. A must-visit when in Chiang Mai!",
    predicted_sentiment: "Very positive",
    review_date: "2024-01-15",
  },
  {
    id: 2,
    attraction_id: 1,
    source: "TripAdvisor",
    text_review:
      "Great national park with beautiful waterfalls and mountain views. The weather can be quite cool at the top, so bring a jacket. Worth the trip for nature lovers.",
    predicted_sentiment: "Positive",
    review_date: "2024-01-10",
  },
  {
    id: 3,
    attraction_id: 1,
    source: "Google Maps",
    text_review:
      "Nice place to visit but can get quite crowded during peak season. The entrance fee is reasonable and there are decent facilities. Good for a day trip.",
    predicted_sentiment: "Neutral",
    review_date: "2024-01-08",
  },
  {
    id: 4,
    attraction_id: 1,
    source: "TripAdvisor",
    text_review:
      "The road to get there is quite winding and can be challenging for some drivers. Limited parking space and can be very busy on weekends.",
    predicted_sentiment: "Negative",
    review_date: "2024-01-05",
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
  const [useFallback, setUseFallback] = useState<boolean>(false)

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

      if (!useFallback) {
        try {
          // Fetch attraction details and reviews in parallel
          const [attractionResponse, reviewsResponse] = await Promise.all([
            fetch(`/api/attractions/${attractionId}`),
            fetch(`/api/attractions/${attractionId}/reviews?limit=20`),
          ])

          if (!attractionResponse.ok || !reviewsResponse.ok) {
            throw new Error(`Failed to fetch data: ${attractionResponse.status}, ${reviewsResponse.status}`)
          }

          const attractionResult: ApiResponse<Attraction> = await attractionResponse.json()
          const reviewsResult: ApiResponse<Review[]> = await reviewsResponse.json()

          if (!attractionResult.success || !attractionResult.data) {
            throw new Error(attractionResult.error || "Failed to fetch attraction details")
          }

          if (!reviewsResult.success || !reviewsResult.data) {
            throw new Error(reviewsResult.error || "Failed to fetch reviews")
          }

          setAttraction(attractionResult.data)
          setReviews(reviewsResult.data)
          return
        } catch (err) {
          console.error("Error fetching from real API, falling back to mock data:", err)
          setUseFallback(true)
        }
      }

      // Use mock data as fallback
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
  }, [attractionId, useFallback])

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

  // Prepare sentiment data for chart - FIXED: Convert strings to numbers
  const sentimentData = {
    "Very Positive": Number(attraction.very_positive_percentage) || 0,
    Positive: Number(attraction.positive_percentage) || 0,
    Neutral: Number(attraction.neutral_percentage) || 0,
    Negative: Number(attraction.negative_percentage) || 0,
    "Very Negative": Number(attraction.very_negative_percentage) || 0,
  }

  // Get the actual total review count from the database
  const totalReviewCount = Number(attraction.review_count || attraction.total_reviews || 0)

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="text-white hover:text-orange-400 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Tier List
        </Button>
      </Link>

      {useFallback && (
        <Alert className="bg-yellow-900/20 border-yellow-900/50 mb-6">
          <AlertDescription className="text-yellow-200">
            Using demo data.
            <Button
              variant="outline"
              size="sm"
              onClick={() => setUseFallback(false)}
              className="ml-4 bg-transparent border-yellow-500 text-yellow-400"
            >
              Try real API
            </Button>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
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

          {/* Sentiment Analysis - Fixed spacing */}
          <Card className="bg-gray-800 border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="text-white">Sentiment Analysis Breakdown</CardTitle>
              <p className="text-gray-400">Based on {totalReviewCount.toLocaleString()} visitor reviews</p>
            </CardHeader>
            <CardContent className="p-0">
              <SentimentChart data={sentimentData} totalReviews={totalReviewCount} />
            </CardContent>
          </Card>

          {/* Sample Reviews - Added extra top margin */}
          <div className="mt-12">
            <ReviewSamples reviews={reviews} />
          </div>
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
