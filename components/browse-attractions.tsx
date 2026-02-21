"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowLeft, Search, Grid, List, Loader2, AlertCircle } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Attraction, ApiResponse } from "@/lib/types"

const tierColors = {
  S: "bg-gradient-to-r from-yellow-400 to-orange-500",
  A: "bg-gradient-to-r from-green-400 to-blue-500",
  B: "bg-gradient-to-r from-blue-400 to-purple-500",
  C: "bg-gradient-to-r from-purple-400 to-pink-500",
  D: "bg-gradient-to-r from-red-400 to-red-600",
}

export function BrowseAttractions() {
  // State management
  const [attractions, setAttractions] = useState<Attraction[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Filter and search states
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedTier, setSelectedTier] = useState("all")
  const [sortBy, setSortBy] = useState("tier")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  // Pagination state
  const [totalCount, setTotalCount] = useState(0)
  const [hasMore, setHasMore] = useState(false)

  // Data fetching function
  const fetchAttractions = async () => {
    try {
      setIsLoading(true)
      setError(null)

      // Construct API URL with query parameters
      const params = new URLSearchParams()

      if (searchQuery.trim()) {
        params.append("search", searchQuery.trim())
      }

      if (selectedCategory !== "all") {
        params.append("category", selectedCategory)
      }

      if (selectedTier !== "all") {
        params.append("tier", selectedTier)
      }

      params.append("sortBy", sortBy)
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
        setTotalCount(result.pagination?.total || 0)
        setHasMore(result.pagination?.hasMore || false)
      } else {
        throw new Error(result.error || "Failed to fetch attractions")
      }
    } catch (err) {
      console.error("Error fetching attractions:", err)
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
      setAttractions([])
    } finally {
      setIsLoading(false)
    }
  }

  // Fetch data when component mounts or filters change
  useEffect(() => {
    fetchAttractions()
  }, [searchQuery, selectedCategory, selectedTier, sortBy])

  // Debounce search input
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchQuery !== undefined) {
        fetchAttractions()
      }
    }, 500)

    return () => clearTimeout(timeoutId)
  }, [searchQuery])

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="text-white hover:text-orange-400 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Browse All Attractions</h1>
        <p className="text-gray-400 text-lg">
          {isLoading ? "Loading attractions..." : `Explore ${totalCount} attractions in Chiang Mai`}
        </p>
      </div>

      {/* Filters and Search */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search attractions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-700 border-gray-600 text-white"
              disabled={isLoading}
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory} disabled={isLoading}>
            <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent className="bg-gray-700 border-gray-600">
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="Nature">Nature</SelectItem>
              <SelectItem value="Temples">Temples</SelectItem>
              <SelectItem value="Markets">Markets</SelectItem>
              <SelectItem value="Museums">Museums</SelectItem>
              <SelectItem value="Family">Family</SelectItem>
              <SelectItem value="Culture">Culture</SelectItem>
              <SelectItem value="Cafes">Cafes</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedTier} onValueChange={setSelectedTier} disabled={isLoading}>
            <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
              <SelectValue placeholder="Tier" />
            </SelectTrigger>
            <SelectContent className="bg-gray-700 border-gray-600">
              <SelectItem value="all">All Tiers</SelectItem>
              <SelectItem value="S">S-Tier</SelectItem>
              <SelectItem value="A">A-Tier</SelectItem>
              <SelectItem value="B">B-Tier</SelectItem>
              <SelectItem value="C">C-Tier</SelectItem>
              <SelectItem value="D">D-Tier</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy} disabled={isLoading}>
            <SelectTrigger className="bg-gray-700 border-gray-600 text-white">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent className="bg-gray-700 border-gray-600">
              <SelectItem value="tier">Tier Ranking</SelectItem>
              <SelectItem value="name">Name (A-Z)</SelectItem>
              <SelectItem value="sentiment">Sentiment Score</SelectItem>
              <SelectItem value="reviews">Review Count</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="flex-1"
              disabled={isLoading}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("list")}
              className="flex-1"
              disabled={isLoading}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>{isLoading ? "Loading..." : `Showing ${attractions.length} of ${totalCount} attractions`}</span>
          <span>
            Sorted by{" "}
            {sortBy === "tier"
              ? "Tier Ranking"
              : sortBy === "name"
                ? "Name"
                : sortBy === "sentiment"
                  ? "Sentiment Score"
                  : "Review Count"}
          </span>
        </div>
      </div>

      {/* Error State */}
      {error && (
        <Alert className="mb-6 bg-red-900/20 border-red-900/50">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-red-200">
            {error}
            <Button variant="outline" size="sm" onClick={fetchAttractions} className="ml-4 bg-transparent">
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-orange-400 mr-3" />
          <span className="text-gray-400 text-lg">Loading attractions...</span>
        </div>
      )}

      {/* Results */}
      {!isLoading && !error && (
        <>
          {attractions.length > 0 ? (
            <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}>
              {attractions.map((attraction) => (
                <Link key={attraction.id} href={`/attraction/${attraction.id}`}>
                  <Card
                    className={`bg-gray-800 border-gray-700 hover:bg-gray-750 transition-all duration-300 hover:scale-105 cursor-pointer group ${viewMode === "list" ? "flex" : ""}`}
                  >
                    <CardContent className={`p-0 ${viewMode === "list" ? "flex w-full" : ""}`}>
                      <div className={`relative ${viewMode === "list" ? "w-48 flex-shrink-0" : ""}`}>
                        <Image
                          src={attraction.image_url || "/placeholder.svg?height=200&width=300"}
                          alt={attraction.title}
                          width={300}
                          height={200}
                          className={`object-cover ${viewMode === "list" ? "w-full h-32 rounded-l-lg" : "w-full h-48 rounded-t-lg"}`}
                        />
                        <div className="absolute top-3 left-3">
                          <Badge className={`${tierColors[attraction.tier]} text-white font-bold`}>
                            {attraction.tier}-Tier
                          </Badge>
                        </div>
                        <div className="absolute top-3 right-3">
                          <Badge variant="secondary" className="bg-black/50 text-white">
                            {attraction.category}
                          </Badge>
                        </div>
                      </div>

                      <div className={`p-6 ${viewMode === "list" ? "flex-1" : ""}`}>
                        <h4 className="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                          {attraction.title}
                        </h4>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{attraction.description}</p>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-semibold">{attraction.sentiment_score}%</span>
                            <span className="text-gray-400 text-sm">positive</span>
                          </div>
                          <span className="text-gray-400 text-sm">
                            {attraction.review_count || attraction.total_reviews} reviews
                          </span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No attractions found matching your criteria.</p>
              <Button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedTier("all")
                }}
                className="mt-4"
                variant="outline"
              >
                Clear Filters
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
