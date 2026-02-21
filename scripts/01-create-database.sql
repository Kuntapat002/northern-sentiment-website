-- Create the database
CREATE DATABASE IF NOT EXISTS chiang_mai_sentimentscout;
USE chiang_mai_sentimentscout;

-- Create the main attractions table
CREATE TABLE IF NOT EXISTS attractions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    location VARCHAR(255),
    opening_hours VARCHAR(255),
    contact_phone VARCHAR(50),
    website_url VARCHAR(255),
    image_url VARCHAR(500),
    tier ENUM('S', 'A', 'B', 'C', 'D') NOT NULL,
    sentiment_score DECIMAL(5,2) DEFAULT 0.00,
    total_reviews INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_tier (tier),
    INDEX idx_category (category),
    INDEX idx_sentiment_score (sentiment_score)
);

-- Create the reviews table
CREATE TABLE IF NOT EXISTS reviews (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attraction_id INT NOT NULL,
    source ENUM('Google Maps', 'TripAdvisor', 'Other') NOT NULL,
    text_review TEXT NOT NULL,
    predicted_sentiment ENUM('Very positive', 'Positive', 'Neutral', 'Negative', 'Very negative') NOT NULL,
    review_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE CASCADE,
    INDEX idx_attraction_id (attraction_id),
    INDEX idx_source (source),
    INDEX idx_predicted_sentiment (predicted_sentiment)
);

-- Create sentiment statistics table for faster queries
CREATE TABLE IF NOT EXISTS sentiment_stats (
    id INT AUTO_INCREMENT PRIMARY KEY,
    attraction_id INT NOT NULL,
    very_positive_count INT DEFAULT 0,
    positive_count INT DEFAULT 0,
    neutral_count INT DEFAULT 0,
    negative_count INT DEFAULT 0,
    very_negative_count INT DEFAULT 0,
    total_count INT DEFAULT 0,
    very_positive_percentage DECIMAL(5,2) DEFAULT 0.00,
    positive_percentage DECIMAL(5,2) DEFAULT 0.00,
    neutral_percentage DECIMAL(5,2) DEFAULT 0.00,
    negative_percentage DECIMAL(5,2) DEFAULT 0.00,
    very_negative_percentage DECIMAL(5,2) DEFAULT 0.00,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(id) ON DELETE CASCADE,
    UNIQUE KEY unique_attraction (attraction_id)
);
