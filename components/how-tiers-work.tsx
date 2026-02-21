import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Brain, BarChart3, Users, Shield } from "lucide-react"
import Link from "next/link"

const tierExplanations = [
  {
    tier: "S",
    label: "Must-Visit",
    description: "Exceptional attractions with consistently high sentiment across a large volume of reviews.",
    color: "bg-gradient-to-r from-yellow-400 to-orange-500",
    criteria: ["Weighted Score ≥ 80", "Predominantly Very Positive sentiment", "High confidence ranking"],
  },
  {
    tier: "A",
    label: "Highly Recommended",
    description: "Strong performers that offer great experiences with minimal negative feedback.",
    color: "bg-gradient-to-r from-green-400 to-blue-500",
    criteria: ["Weighted Score: 70 - 79", "Strong Positive sentiment", "Highly reliable quality"],
  },
  {
    tier: "B",
    label: "Worth a Visit",
    description: "Solid attractions that generally please visitors but may have some minor drawbacks.",
    color: "bg-gradient-to-r from-blue-400 to-purple-500",
    criteria: ["Weighted Score: 55 - 69", "Mostly Positive or Neutral sentiment", "Good overall value"],
  },
  {
    tier: "C",
    label: "Mixed Feelings",
    description: "Attractions with inconsistent experiences or significant polarizing opinions.",
    color: "bg-gradient-to-r from-purple-400 to-pink-500",
    criteria: ["Weighted Score: 40 - 54", "Notable mix of positive and negative reviews", "Variable service or quality"],
  },
  {
    tier: "D",
    label: "Approach with Caution",
    description: "Attractions that currently face significant visitor dissatisfaction or systemic issues.",
    color: "bg-gradient-to-r from-red-400 to-red-600",
    criteria: ["Weighted Score < 40", "High volume of negative sentiment", "Frequent visitor concerns"],
  },
]

export function HowTiersWork() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/">
        <Button variant="ghost" className="text-white hover:text-orange-400 mb-6">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>
      </Link>

      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">How Our Tier System Works</h1>
          <p className="text-xl text-gray-400">
            Understanding our Bayesian Average scoring and AI-powered ranking methodology
          </p>
        </div>

        {/* Methodology Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gray-800 border-gray-700 text-center">
            <CardContent className="p-6">
              <Users className="h-12 w-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Real Reviews</h3>
              <p className="text-gray-400 text-sm">
                Authentic visitor reviews from Google Maps and TripAdvisor
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-center">
            <CardContent className="p-6">
              <Brain className="h-12 w-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-400 text-sm">
                Advanced models categorize reviews into 5 distinct sentiment levels
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-center">
            <CardContent className="p-6">
              <BarChart3 className="h-12 w-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Weighted Scoring</h3>
              <p className="text-gray-400 text-sm">
                Bayesian Average prevents small sample sizes from skewing results
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700 text-center">
            <CardContent className="p-6">
              <Shield className="h-12 w-12 text-orange-400 mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">Tier Assignment</h3>
              <p className="text-gray-400 text-sm">
                Normalized scores (0-100) determine the final tier placement
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Scoring Methodology */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Scoring Methodology: Bayesian Average</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-gray-300">
              Unlike a simple average, we use a <strong>Bayesian Weighted Average</strong> to calculate scores. This mathematical approach ensures that attractions with only a handful of reviews (even if all are 5-star) don't unfairly outrank established places with thousands of consistent positive ratings.
            </p>
            <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 font-mono text-sm text-orange-400">
              Score = (v × R + m × C) / (v + m)
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <ul className="text-gray-400 space-y-1">
                <li><span className="text-white font-semibold">v:</span> Number of reviews</li>
                <li><span className="text-white font-semibold">R:</span> Average sentiment of the attraction</li>
              </ul>
              <ul className="text-gray-400 space-y-1">
                <li><span className="text-white font-semibold">m:</span> Confidence weight (set to 15)</li>
                <li><span className="text-white font-semibold">C:</span> Global mean sentiment (3.82)</li>
              </ul>
            </div>
            <p className="text-gray-400 text-sm italic">
              The resulting score is then normalized to a 0-100 scale for tier categorization.
            </p>
          </CardContent>
        </Card>

        {/* Sentiment Categories */}
        <Card className="bg-gray-800 border-gray-700 mb-8">
          <CardHeader>
            <CardTitle className="text-white">Sentiment Classification</CardTitle>
            <p className="text-gray-400">Our AI model classifies each review into one of five sentiment categories:</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { name: "Very Positive", color: "bg-green-500", description: "Exceptional experiences" },
                { name: "Positive", color: "bg-green-400", description: "Good experiences" },
                { name: "Neutral", color: "bg-yellow-500", description: "Mixed or average" },
                { name: "Negative", color: "bg-red-400", description: "Poor experiences" },
                { name: "Very Negative", color: "bg-red-500", description: "Terrible experiences" },
              ].map((sentiment) => (
                <div key={sentiment.name} className="text-center">
                  <Badge className={`${sentiment.color} text-white mb-2 w-full justify-center`}>{sentiment.name}</Badge>
                  <p className="text-gray-400 text-xs">{sentiment.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tier Explanations */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-white text-center mb-8">Tier Breakdown</h2>

          {tierExplanations.map((tier) => (
            <Card key={tier.tier} className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-lg ${tier.color} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-2xl font-bold text-white">{tier.tier}</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-white">{tier.tier}-Tier</h3>
                      <Badge className={`${tier.color} text-white`}>{tier.label}</Badge>
                    </div>
                    <p className="text-gray-300 mb-4">{tier.description}</p>
                    <div>
                      <h4 className="text-white font-semibold mb-2">Criteria:</h4>
                      <ul className="space-y-1">
                        {tier.criteria.map((criterion, index) => (
                          <li key={index} className="text-gray-400 text-sm flex items-center">
                            <span className="w-2 h-2 bg-orange-400 rounded-full mr-2 flex-shrink-0"></span>
                            {criterion}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust & Transparency */}
        <Card className="bg-gray-800 border-gray-700 mt-12">
          <CardHeader>
            <CardTitle className="text-white">Trust & Transparency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-white font-semibold mb-2">Data Sources</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>• Google Maps reviews</li>
                  <li>• TripAdvisor reviews</li>
                  <li>• Only verified visitor reviews</li>
                  <li>• Regular data updates</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">Quality Assurance</h4>
                <ul className="text-gray-400 text-sm space-y-1">
                  <li>• Minimum 50 reviews per attraction</li>
                  <li>• Spam and fake review filtering</li>
                  <li>• Continuous model improvement</li>
                  <li>• Human validation of edge cases</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
