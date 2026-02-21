"use client"

import { useState, useEffect } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Filter, ChevronDown, X } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const categories = ["All", "Temples", "Markets", "Nature", "Cafes", "Museums", "Culture", "Family"]
const tiers = ["All Tiers", "S-Tier", "A-Tier", "B-Tier", "C-Tier", "D-Tier"]

interface SearchAndFiltersProps {
  onSearchChange: (query: string) => void
  onCategoryChange: (category: string) => void
  onTierChange: (tier: string) => void
  searchQuery: string
  selectedCategory: string
  selectedTier: string
  resultsCount?: number
  isLoading?: boolean
}

export function SearchAndFilters({
  onSearchChange,
  onCategoryChange,
  onTierChange,
  searchQuery,
  selectedCategory,
  selectedTier,
  resultsCount = 0,
  isLoading = false,
}: SearchAndFiltersProps) {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery)

  // Debounce search input
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearchChange(localSearchQuery)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [localSearchQuery, onSearchChange])

  const clearAllFilters = () => {
    setLocalSearchQuery("")
    onSearchChange("")
    onCategoryChange("All")
    onTierChange("All Tiers")
  }

  const hasActiveFilters = searchQuery || selectedCategory !== "All" || selectedTier !== "All Tiers"

  return (
    <div className="mb-8 space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
          <Input
            placeholder="Search attractions..."
            value={localSearchQuery}
            onChange={(e) => setLocalSearchQuery(e.target.value)}
            className="pl-10 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
            disabled={isLoading}
          />
          {localSearchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0 text-gray-400 hover:text-white"
              onClick={() => setLocalSearchQuery("")}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <div className="flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                disabled={isLoading}
              >
                <Filter className="mr-2 h-4 w-4" />
                {selectedCategory}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-gray-800 border-gray-700">
              {categories.map((category) => (
                <DropdownMenuItem
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`text-white hover:bg-gray-700 ${selectedCategory === category ? "bg-gray-700" : ""}`}
                >
                  {category}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                disabled={isLoading}
              >
                {selectedTier}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-gray-800 border-gray-700">
              {tiers.map((tier) => (
                <DropdownMenuItem
                  key={tier}
                  onClick={() => onTierChange(tier)}
                  className={`text-white hover:bg-gray-700 ${selectedTier === tier ? "bg-gray-700" : ""}`}
                >
                  {tier}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllFilters}
              className="bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700 hover:text-white"
              disabled={isLoading}
            >
              <X className="mr-1 h-4 w-4" />
              Clear
            </Button>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-400">
        <span>
          {isLoading ? "Searching..." : `Showing ${resultsCount} attraction${resultsCount !== 1 ? "s" : ""}`}
          {hasActiveFilters && !isLoading && <span className="ml-2 text-orange-400">(filtered)</span>}
        </span>
        <span>
          {searchQuery && <span>Search: "{searchQuery}"</span>}
          {selectedCategory !== "All" && <span className="ml-2">Category: {selectedCategory}</span>}
          {selectedTier !== "All Tiers" && <span className="ml-2">Tier: {selectedTier}</span>}
        </span>
      </div>
    </div>
  )
}
