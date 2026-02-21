"use client"

import { useEffect, useState } from "react"

interface SentimentChartProps {
  data: Record<string, number>
}

const COLORS = {
  "Very Positive": "#10B981",
  Positive: "#34D399",
  Neutral: "#FBBF24",
  Negative: "#F87171",
  "Very Negative": "#EF4444",
}

export function SentimentChart({ data }: SentimentChartProps) {
  const [chartData, setChartData] = useState<Array<{ name: string; value: number; color: string; percentage: number }>>(
    [],
  )
  const [hasData, setHasData] = useState(false)

  useEffect(() => {
    console.log("=== SENTIMENT CHART DEBUG ===")
    console.log("Raw data received:", data)
    console.log("Data type:", typeof data)
    console.log("Data keys:", Object.keys(data))
    console.log("Data values:", Object.values(data))

    // Calculate total for percentage calculation
    const total = Object.values(data).reduce((sum, value) => {
      const numValue = Number(value) || 0
      console.log(`Processing value: ${value} -> ${numValue}`)
      return sum + numValue
    }, 0)

    console.log("Calculated total:", total)

    if (total === 0) {
      console.log("No data to display - total is 0")
      setHasData(false)
      return
    }

    // Transform the data for the chart
    const transformedData = Object.entries(data)
      .map(([sentiment, value]) => {
        const numValue = Number(value) || 0
        const percentage = total > 0 ? (numValue / total) * 100 : 0

        console.log(`${sentiment}: ${value} -> ${numValue} -> ${percentage}%`)

        return {
          name: sentiment,
          value: numValue,
          color: COLORS[sentiment as keyof typeof COLORS] || "#CBD5E1",
          percentage: percentage,
        }
      })
      .filter((item) => item.value > 0)

    console.log("Transformed chart data:", transformedData)
    setChartData(transformedData)
    setHasData(transformedData.length > 0)
  }, [data])

  if (!hasData) {
    return (
      <div className="h-80 flex flex-col items-center justify-center text-gray-400 bg-gray-700/20 rounded-lg">
        <div className="text-center space-y-4">
          <p className="text-lg mb-2">No sentiment data available</p>
          <div className="text-xs bg-gray-800 p-4 rounded max-w-md">
            <p className="text-yellow-400 mb-2">Debug Info:</p>
            <pre className="text-left">{JSON.stringify(data, null, 2)}</pre>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="h-80 flex flex-col">
      {/* Debug Panel */}
      <div className="mb-4 p-3 bg-gray-800 rounded text-xs">
        <p className="text-yellow-400 mb-2">Chart Debug:</p>
        <p className="text-gray-300">Items to display: {chartData.length}</p>
        <p className="text-gray-300">Total value: {chartData.reduce((sum, item) => sum + item.value, 0)}</p>
      </div>

      {/* Simple Bar Chart */}
      <div className="flex-1 space-y-4">
        {chartData.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-white font-medium">{item.name}</span>
              <span className="text-gray-300">{item.percentage.toFixed(1)}%</span>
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

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-600">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Most Common:</span>
            <span className="text-white ml-2">
              {chartData.reduce((max, item) => (item.percentage > max.percentage ? item : max), chartData[0])?.name ||
                "N/A"}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Total Reviews:</span>
            <span className="text-white ml-2">{chartData.reduce((sum, item) => sum + item.value, 0)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
