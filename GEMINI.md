# GEMINI.md - Chiang Mai SentimentScout

This document provides a comprehensive overview of the Chiang Mai SentimentScout project to assist Gemini CLI and other AI agents in understanding the codebase and development workflows.

## Project Overview

**Chiang Mai SentimentScout** is a web-based platform designed to help travelers discover the best attractions in Chiang Mai, Thailand, ranked by real visitor sentiment. The application uses sentiment analysis of thousands of reviews from sources like Google Maps and TripAdvisor to categorize attractions into tiers (S, A, B, C, D).

### Core Technologies
- **Frontend**: [Next.js 14](https://nextjs.org/) (App Router), [React 18](https://reactjs.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Radix UI](https://www.radix-ui.com/) (via shadcn/ui)
- **Database**: [SQLite](https://www.sqlite.org/) (using `better-sqlite3`)
- **Visualizations**: [Recharts](https://recharts.org/) for sentiment breakdown
- **Icons**: [Lucide React](https://lucide.dev/)
- **Type Safety**: [TypeScript](https://www.typescriptlang.org/)

### Architecture
- **App Router**: Uses the Next.js App Router for both UI pages (`app/`) and API endpoints (`app/api/`).
- **Database Integration**: Centralized database connection logic in `lib/database.ts` using SQLite.
- **API-First Design**: Frontend components fetch data from local API routes.
- **Sentiment Scoring**: Attractions are ranked based on a `sentiment_score` (mapped from `avg_sentiment_score` in SQLite) and categorized into tiers. Detailed sentiment statistics are stored in the `sentiment_stats` table.

## Building and Running

### Prerequisites
- Node.js 18+
- SQLite (Local database file)

### Key Commands
- `npm install`: Install project dependencies.
- `npm run dev`: Start the development server on `http://localhost:3000`.
- `npm run build`: Build the application for production.
- `npm run start`: Start the production server.
- `npm run lint`: Run ESLint for code quality checks.

### Database Setup
The project is configured to use an existing SQLite database. By default, it looks for the database at:
`/home/ken/Project/northernth-sentiment-analysis/data/sentiment_analysis.db`

You can override this path by setting the `SQLITE_PATH` environment variable in `.env.local`.

## Development Conventions

### Code Style & Structure
- **Components**: UI components are located in `components/` and `components/ui/` (shadcn).
- **Hooks**: Custom React hooks are stored in `hooks/`.
- **Types**: All shared TypeScript interfaces are defined in `lib/types.ts`.
- **Database Logic**: SQL queries are primarily found within the API route handlers (`app/api/`).

### Data Fetching
- Components use `fetch` for client-side data retrieval.
- Most components implement a `useFallback` state to provide mock data if the database is unavailable or the API fails.

### Sentiment Tiers
- **S-Tier**: Must-Visit (High sentiment score)
- **A-Tier**: Highly Recommended
- **B-Tier**: Worth a Visit
- **C-Tier**: Mixed Feelings
- **D-Tier**: Approach with Caution

## Key Files
- `app/page.tsx`: Main entry point (Landing Page).
- `app/api/attractions/route.ts`: Primary API for listing and filtering attractions.
- `lib/database.ts`: MySQL connection singleton.
- `lib/types.ts`: Core data model definitions.
- `components/tier-list.tsx`: Main component for displaying the ranked attraction list.
- `components/attraction-details.tsx`: Detailed view for individual attractions.
