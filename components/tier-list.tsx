"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Star, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import type { Attraction, ApiResponse } from "@/lib/types"

const tierColors = {
  S: "bg-gradient-to-r from-yellow-400 to-orange-500",
  A: "bg-gradient-to-r from-green-400 to-blue-500",
  B: "bg-gradient-to-r from-blue-400 to-purple-500",
  C: "bg-gradient-to-r from-purple-400 to-pink-500",
  D: "bg-gradient-to-r from-red-400 to-red-600",
}

const tierLabels = {
  S: "Must-Visit",
  A: "Highly Recommended",
  B: "Worth a Visit",
  C: "Mixed Feelings",
  D: "Approach with Caution",
}

interface TierListProps {
  searchQuery: string
  selectedCategory: string
  selectedTier: string
  onResultsChange: (count: number) => void
  onLoadingChange: (loading: boolean) => void
}

export function TierList({
  searchQuery,
  selectedCategory,
  selectedTier,
  onResultsChange,
  onLoadingChange,
}: TierListProps) {
  const [attractions, setAttractions] = useState<Attraction[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)
  const [useFallback, setUseFallback] = useState<boolean>(false)

  const fetchAttractions = async () => {
    try {
      setIsLoading(true)
      onLoadingChange(true)
      setError(null)

      // Try the real API first
      if (!useFallback) {
        try {
          // Construct API URL with query parameters
          const params = new URLSearchParams()

          if (searchQuery.trim()) {
            params.append("search", searchQuery.trim())
          }

          if (selectedCategory !== "All") {
            params.append("category", selectedCategory)
          }

          if (selectedTier !== "All Tiers") {
            // Convert "S-Tier" to "S", etc.
            const tierValue = selectedTier.replace("-Tier", "")
            params.append("tier", tierValue)
          }

          params.append("sortBy", "tier")
          params.append("limit", "50")
          params.append("offset", "0")

          const url = `/api/attractions?${params.toString()}`
          const response = await fetch(url)

          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
          }

          const result: ApiResponse<Attraction[]> = await response.json()

          if (result.success && result.data) {
            setAttractions(result.data)
            onResultsChange(result.data.length)
            return
          } else {
            throw new Error(result.error || "Failed to fetch attractions")
          }
        } catch (err) {
          console.error("Error fetching from real API, falling back to mock data:", err)
          setUseFallback(true)
        }
      }

      // Fallback to mock data if real API fails
      const mockResponse = await fetch("/api/mock-attractions?limit=20")
      const mockResult: ApiResponse<Attraction[]> = await mockResponse.json()

      if (mockResult.success && mockResult.data) {
        // Apply client-side filtering for mock data
        let filteredData = mockResult.data

        if (searchQuery.trim()) {
          filteredData = filteredData.filter(
            (attraction) =>
              attraction.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
              attraction.description.toLowerCase().includes(searchQuery.toLowerCase()),
          )
        }

        if (selectedCategory !== "All") {
          filteredData = filteredData.filter((attraction) => attraction.category === selectedCategory)
        }

        if (selectedTier !== "All Tiers") {
          const tierValue = selectedTier.replace("-Tier", "")
          filteredData = filteredData.filter((attraction) => attraction.tier === tierValue)
        }

        setAttractions(filteredData)
        onResultsChange(filteredData.length)
      } else {
        throw new Error("Failed to fetch attractions from mock API")
      }
    } catch (err) {
      console.error("Error fetching attractions:", err)
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
      onResultsChange(0)
    } finally {
      setIsLoading(false)
      onLoadingChange(false)
    }
  }

  useEffect(() => {
    fetchAttractions()
  }, [searchQuery, selectedCategory, selectedTier, useFallback])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-orange-400 mr-3" />
        <span className="text-gray-400 text-lg">Loading attractions...</span>
      </div>
    )
  }

  if (error) {
    return (
      <Alert className="bg-red-900/20 border-red-900/50 mb-8">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription className="text-red-200">
          {error}
          <Button variant="outline" size="sm" onClick={fetchAttractions} className="ml-4 bg-transparent">
            Try Again
          </Button>
        </AlertDescription>
      </Alert>
    )
  }

  if (attractions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg mb-4">No attractions found matching your criteria.</p>
        <p className="text-gray-500 text-sm">Try adjusting your search terms or filters.</p>
      </div>
    )
  }

  const groupedAttractions = attractions.reduce(
    (acc, attraction) => {
      if (!acc[attraction.tier]) {
        acc[attraction.tier] = []
      }
      acc[attraction.tier].push(attraction)
      return acc
    },
    {} as Record<string, Attraction[]>,
  )

  return (
    <div className="space-y-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">Chiang Mai Attraction Tiers</h2>
        <p className="text-gray-400 text-lg">Ranked by sentiment analysis of thousands of real visitor reviews</p>
        {useFallback && (
          <div className="mt-2 text-yellow-400 text-sm">
            Using demo data.
            <Button
              variant="link"
              size="sm"
              onClick={() => setUseFallback(false)}
              className="text-yellow-400 p-0 h-auto ml-2"
            >
              Try real API
            </Button>
          </div>
        )}
      </div>

      {Object.entries(groupedAttractions).map(([tier, tierAttractions]) => (
        <div key={tier} className="space-y-4">
          <div className="flex items-center gap-4 mb-6">
            <div
              className={`w-16 h-16 rounded-lg ${tierColors[tier as keyof typeof tierColors]} flex items-center justify-center`}
            >
              <span className="text-2xl font-bold text-white">{tier}</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-white">{tier}-Tier</h3>
              <p className="text-gray-400">{tierLabels[tier as keyof typeof tierLabels]}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tierAttractions.map((attraction) => (
              <Link key={attraction.id} href={`/attraction/${attraction.id}`}>
                <Card className="bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-300 hover:scale-105 cursor-pointer group">
                  <CardContent className="p-0">
                    <div className="relative">
                      <Image
                        src={attraction.image_url || "/placeholder.svg?height=200&width=300"}
                        alt={attraction.title}
                        width={300}
                        height={200}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className={`${tierColors[tier as keyof typeof tierColors]} text-white font-bold`}>
                          {tier}-Tier
                        </Badge>
                      </div>
                      <div className="absolute top-3 right-3">
                        <Badge variant="secondary" className="bg-black/50 text-white">
                          {attraction.category}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-6">
                      <h4 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                        {attraction.title}
                      </h4>
                      <p className="text-gray-400 text-sm mb-4 line-clamp-3">{attraction.description}</p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 text-orange-400 fill-current" />
                            <span className="text-white font-semibold">{attraction.sentiment_score}%</span>
                          </div>
                          <span className="text-gray-400 text-sm">positive</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-400 text-sm">
                          <MapPin className="h-4 w-4" />
                          <span>
                            {(attraction.review_count || attraction.total_reviews || 0).toLocaleString()} reviews
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
