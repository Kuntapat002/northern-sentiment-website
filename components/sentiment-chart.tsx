"use client"

import { useEffect, useState } from "react"

interface SentimentChartProps {
  data: Record<string, number>
  totalReviews?: number
}

const COLORS = {
  "Very Positive": "#10B981",
  Positive: "#34D399",
  Neutral: "#FBBF24",
  Negative: "#F87171",
  "Very Negative": "#EF4444",
}

export function SentimentChart({ data, totalReviews }: SentimentChartProps) {
  const [chartData, setChartData] = useState<Array<{ name: string; value: number; color: string; percentage: number }>>(
    [],
  )
  const [hasData, setHasData] = useState(false)

  useEffect(() => {
    console.log("SentimentChart received data:", data)
    console.log("Total reviews from database:", totalReviews)

    // Use the actual total reviews from database, or calculate from percentages as fallback
    const actualTotal = totalReviews || 100

    // Calculate total percentage to verify data integrity
    const totalPercentage = Object.values(data).reduce((sum, value) => sum + (Number(value) || 0), 0)
    console.log("Total percentage:", totalPercentage)

    if (totalPercentage === 0) {
      setHasData(false)
      return
    }

    // Transform the data for the chart
    const transformedData = Object.entries(data)
      .map(([sentiment, percentage]) => {
        const numPercentage = Number(percentage) || 0
        // Calculate actual count from percentage and total reviews
        const actualCount = Math.round((numPercentage / 100) * actualTotal)

        console.log(`${sentiment}: ${percentage}% -> ${actualCount} reviews`)

        return {
          name: sentiment,
          value: actualCount,
          color: COLORS[sentiment as keyof typeof COLORS] || "#CBD5E1",
          percentage: numPercentage,
        }
      })
      .filter((item) => item.percentage > 0)

    console.log("Transformed chart data:", transformedData)
    setChartData(transformedData)
    setHasData(transformedData.length > 0)
  }, [data, totalReviews])

  if (!hasData) {
    return (
      <div className="h-80 flex flex-col items-center justify-center text-gray-400 bg-gray-700/20 rounded-lg p-6">
        <div className="text-center">
          <p className="text-lg mb-2">No sentiment data available</p>
          <p className="text-sm">Data received: {JSON.stringify(data)}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 pb-8">
      {/* Simple Bar Chart */}
      <div className="space-y-4 mb-8">
        {chartData.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white font-medium">{item.name}</span>
              <div className="text-right">
                <span className="text-gray-300">{item.percentage.toFixed(1)}%</span>
                <span className="text-gray-500 text-xs ml-2">({item.value.toLocaleString()})</span>
              </div>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className="h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Summary - With extra bottom padding */}
      <div className="pt-6 pb-4 border-t border-gray-600">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col space-y-1">
            <span className="text-gray-400 text-sm">Most Common:</span>
            <span className="text-white font-semibold">
              {chartData.reduce((max, item) => (item.percentage > max.percentage ? item : max), chartData[0])?.name ||
                "N/A"}
            </span>
          </div>
          <div className="flex flex-col space-y-1">
            <span className="text-gray-400 text-sm">Total Reviews:</span>
            <span className="text-white font-semibold">
              {(totalReviews || chartData.reduce((sum, item) => sum + item.value, 0)).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
