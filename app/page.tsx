"use client"

import { useState } from "react"
import { HeroSection } from "@/components/hero-section"
import { TierList } from "@/components/tier-list"
import { SearchAndFilters } from "@/components/search-and-filters"

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedTier, setSelectedTier] = useState("All Tiers")
  const [resultsCount, setResultsCount] = useState(0)
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="min-h-screen bg-gray-900">
      <HeroSection />
      <div className="container mx-auto px-4 py-8" id="attractions-section">
        <SearchAndFilters
          onSearchChange={setSearchQuery}
          onCategoryChange={setSelectedCategory}
          onTierChange={setSelectedTier}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedTier={selectedTier}
          resultsCount={resultsCount}
          isLoading={isLoading}
        />
        <TierList
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
          selectedTier={selectedTier}
          onResultsChange={setResultsCount}
          onLoadingChange={setIsLoading}
        />
      </div>
    </div>
  )
}
