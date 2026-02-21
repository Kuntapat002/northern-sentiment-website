"use client"

import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  const scrollToAttractions = () => {
    const attractionsSection = document.getElementById("attractions-section")
    if (attractionsSection) {
      attractionsSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="relative h-[60vh] bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center">
      {/* Background Image - Using your temple image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{
          backgroundImage: "url('https://thechiangmai.com/oldtown/wp-content/uploads/2023/02/A-QUICK-HISTORY-OF-CHIANG-MAI2.jpg')",
        }}
      />

      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
          Chiang Mai <span className="text-orange-500">SentimentScout</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto drop-shadow-md">
          Discover Chiang Mai's Best Attractions, Ranked by Real Visitor Sentiment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600 shadow-lg" onClick={scrollToAttractions}>
            <Search className="mr-2 h-5 w-5" />
            Explore Attractions
          </Button>
          <Link href="/how-tiers-work">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent shadow-lg"
            >
              How Our Tiers Work
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
