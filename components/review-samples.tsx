import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Quote } from "lucide-react"
import type { Review } from "@/lib/types"

interface ReviewSamplesProps {
  reviews: Review[]
}

const sentimentColors = {
  "Very positive": "bg-green-500",
  Positive: "bg-green-400",
  Neutral: "bg-yellow-500",
  Negative: "bg-red-400",
  "Very negative": "bg-red-500",
}

export function ReviewSamples({ reviews }: ReviewSamplesProps) {
  // Group reviews by sentiment and take max 2 per sentiment
  const reviewsBySentiment = reviews.reduce((acc: Record<string, Review[]>, review) => {
    if (!acc[review.predicted_sentiment]) {
      acc[review.predicted_sentiment] = []
    }
    if (acc[review.predicted_sentiment].length < 2) {
      acc[review.predicted_sentiment].push(review)
    }
    return acc
  }, {})

  const hasReviews = Object.keys(reviewsBySentiment).length > 0

  return (
    <Card className="bg-gray-800 border-gray-700">
      <CardHeader>
        <CardTitle className="text-white">Sample Reviews by Sentiment</CardTitle>
        <p className="text-gray-400">Real visitor experiences across different sentiment categories</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {hasReviews ? (
          Object.entries(reviewsBySentiment).map(([sentiment, sentimentReviews]) => (
            <div key={sentiment}>
              {sentimentReviews.map((review, index) => (
                <div key={review.id} className="border-l-4 border-gray-600 pl-4 py-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge
                      className={`${sentimentColors[review.predicted_sentiment as keyof typeof sentimentColors]} text-white`}
                    >
                      {review.predicted_sentiment}
                    </Badge>
                    <Quote className="h-4 w-4 text-gray-400" />
                    <span className="text-gray-500 text-xs">{review.source}</span>
                  </div>
                  <p className="text-gray-300 italic">"{review.text_review}"</p>
                  {review.review_date && (
                    <p className="text-gray-500 text-xs mt-1">{new Date(review.review_date).toLocaleDateString()}</p>
                  )}
                </div>
              ))}
            </div>
          ))
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-400">No reviews available for this attraction.</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
