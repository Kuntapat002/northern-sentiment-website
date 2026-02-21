"use client"

import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function HeroSection() {
  const scrollToAttractions = () => {
    const attractionsSection = document.getElementById("attractions-section")
    if (attractionsSection) {
      attractionsSection.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div className="relative h-[60vh] bg-gradient-to-b from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
      {/* Background Image using Next.js Image component */}
      <Image
        src="/images/chiang-mai-hero.jpg" // Replace with your image path
        alt="Chiang Mai landscape"
        fill
        className="object-cover opacity-30"
        priority
        quality={85}
      />

      <div className="relative z-10 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">
          Chiang Mai <span className="text-orange-500">SentimentScout</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
          Discover Chiang Mai's Best Attractions, Ranked by Real Visitor Sentiment
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="bg-orange-500 hover:bg-orange-600" onClick={scrollToAttractions}>
            <Search className="mr-2 h-5 w-5" />
            Explore Attractions
          </Button>
          <Link href="/how-tiers-work">
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900 bg-transparent"
            >
              How Our Tiers Work
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
