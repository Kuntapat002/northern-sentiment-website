import Database from "better-sqlite3"
import path from "path"

let db: Database.Database | null = null

const SQLITE_PATH = process.env.SQLITE_PATH || "/home/ken/Project/northernth-sentiment-analysis/data/sentiment_analysis.db"

export function getDatabase() {
  if (!db) {
    try {
      console.log(`Connecting to SQLite database at: ${SQLITE_PATH}`)
      db = new Database(SQLITE_PATH, { verbose: console.log })
      db.pragma("foreign_keys = ON")
      console.log("Connected to SQLite database successfully")
    } catch (error) {
      console.error("Error connecting to SQLite database:", error)
      throw error
    }
  }
  return db
}

export function closeDatabase() {
  if (db) {
    db.close()
    db = null
    console.log("SQLite database connection closed")
  }
}

export function testConnection() {
  try {
    const database = getDatabase()
    const result = database.prepare("SELECT 1").get()
    return !!result
  } catch (error) {
    console.error("SQLite connection test failed:", error)
    return false
  }
}
