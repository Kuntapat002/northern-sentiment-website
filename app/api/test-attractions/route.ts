import { NextResponse } from "next/server"
import { getDatabase } from "@/lib/database"

export async function GET() {
  try {
    const db = getDatabase()

    // Simple query without complex joins - SQLite schema
    const simpleQuery = "SELECT id, title FROM attractions LIMIT 5"

    console.log("Testing simple query:", simpleQuery)

    const rows = db.prepare(simpleQuery).all()

    console.log("Query results:", rows)

    return NextResponse.json({
      success: true,
      message: "SQLite database test successful",
      data: rows,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Database test error:", error)
    return NextResponse.json(
      {
        success: false,
        message: "Database test failed",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
