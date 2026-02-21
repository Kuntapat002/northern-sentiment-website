# Chiang Mai SentimentScout Backend

A Node.js/Next.js backend application with MySQL database for the Chiang Mai SentimentScout project.

## Features

- **MySQL Database Schema** with attractions, reviews, and sentiment statistics
- **RESTful API Endpoints** for data retrieval
- **Environment Variable Configuration** for security
- **Sentiment Analysis Integration** ready
- **Pagination Support** for large datasets
- **Search and Filtering** capabilities

## Database Schema

### Tables

1. **attractions** - Main attractions data
2. **reviews** - Individual reviews with sentiment analysis
3. **sentiment_stats** - Aggregated sentiment statistics for performance

## API Endpoints

### Attractions

- `GET /api/attractions` - List all attractions with filtering and pagination
  - Query params: `category`, `tier`, `search`, `sortBy`, `limit`, `offset`
- `GET /api/attractions/[id]` - Get specific attraction details
- `GET /api/attractions/[id]/reviews` - Get reviews for an attraction

### Statistics

- `GET /api/stats` - Get overall platform statistics
- `GET /api/test-db` - Test database connection

## Setup Instructions

### 1. Database Setup

1. Install MySQL (8.0+ recommended)
2. Create a new database user (optional but recommended)
3. Run the SQL scripts in order:
   \`\`\`bash
   mysql -u your_username -p < scripts/01-create-database.sql
   mysql -u your_username -p < scripts/02-seed-sample-data.sql
   mysql -u your_username -p < scripts/03-create-sentiment-stats.sql
   \`\`\`

### 2. Environment Configuration

1. Copy `.env.example` to `.env.local`:
   \`\`\`bash
   cp .env.example .env.local
   \`\`\`

2. Update the database credentials in `.env.local`:
   \`\`\`env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_NAME=chiang_mai_sentimentscout
   DB_SSL=false
   \`\`\`

### 3. Application Setup

1. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

2. Test database connection:
   \`\`\`bash
   npm run dev
   # Then visit: http://localhost:3000/api/test-db
   \`\`\`

3. Start development server:
   \`\`\`bash
   npm run dev
   \`\`\`

## API Usage Examples

### Get All Attractions
\`\`\`bash
curl "http://localhost:3000/api/attractions"
\`\`\`

### Filter by Category and Tier
\`\`\`bash
curl "http://localhost:3000/api/attractions?category=Nature&tier=S"
\`\`\`

### Search Attractions
\`\`\`bash
curl "http://localhost:3000/api/attractions?search=temple"
\`\`\`

### Get Attraction Details
\`\`\`bash
curl "http://localhost:3000/api/attractions/1"
\`\`\`

### Get Reviews for Attraction
\`\`\`bash
curl "http://localhost:3000/api/attractions/1/reviews?sentiment=Very%20positive"
\`\`\`

### Get Platform Statistics
\`\`\`bash
curl "http://localhost:3000/api/stats"
\`\`\`

## Data Import

To import your sentiment analysis data:

1. Use the existing database schema
2. Map your CSV columns to the database structure:
   - `Source` → `reviews.source`
   - `title` → `attractions.title`
   - `text_review` → `reviews.text_review`
   - `predicted_sentiment` → `reviews.predicted_sentiment`

3. After importing reviews, run the sentiment statistics update:
   \`\`\`sql
   CALL UpdateSentimentStats(attraction_id);
   \`\`\`

## Production Deployment

1. Set up MySQL database on your production server
2. Configure environment variables for production
3. Build and deploy the application:
   \`\`\`bash
   npm run build
   npm start
   \`\`\`

## Security Considerations

- All database credentials are stored in environment variables
- SQL injection protection through parameterized queries
- Input validation on API endpoints
- CORS configuration for production use

## Performance Optimizations

- Database indexes on frequently queried columns
- Sentiment statistics pre-calculated for faster queries
- Pagination to handle large datasets
- Connection pooling for production use
\`\`\`

This complete backend solution provides:

1. **Comprehensive MySQL schema** with proper relationships and indexes
2. **RESTful API endpoints** for all data operations
3. **Environment variable configuration** for security
4. **Sample data** to test the system
5. **Proper error handling** and response formatting
6. **Performance optimizations** with pre-calculated statistics
7. **Complete documentation** for setup and usage

The backend is ready to integrate with your existing frontend and can easily import your sentiment analysis dataset.
