import { NextResponse } from "next/server"
import { testConnection } from "@/lib/database"

export async function GET() {
  try {
    const isConnected = testConnection()

    if (isConnected) {
      return NextResponse.json({
        success: true,
        message: "SQLite database connection successful",
        path: process.env.SQLITE_PATH || "/home/ken/Project/northernth-sentiment-analysis/data/sentiment_analysis.db",
        timestamp: new Date().toISOString(),
      })
    } else {
      return NextResponse.json(
        {
          success: false,
          message: "SQLite database connection failed",
        },
        { status: 500 },
      )
    }
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: "Database connection test failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
