-- First, let's update the sentiment statistics for all attractions
-- This will calculate the percentages based on the reviews in the database

-- Update sentiment stats for attraction ID 1 (Doi Inthanon)
CALL UpdateSentimentStats(1);

-- Update sentiment stats for attraction ID 2 (Tha Phae Walking Street)  
CALL UpdateSentimentStats(2);

-- Update sentiment stats for attraction ID 3 (Wat Phra Singh)
CALL UpdateSentimentStats(3);

-- Update sentiment stats for all other attractions
CALL UpdateSentimentStats(4);
CALL UpdateSentimentStats(5);
CALL UpdateSentimentStats(6);
CALL UpdateSentimentStats(7);
CALL UpdateSentimentStats(8);

-- Let's also verify the data by checking what's in the sentiment_stats table
SELECT 
    a.id,
    a.title,
    ss.very_positive_count,
    ss.positive_count,
    ss.neutral_count,
    ss.negative_count,
    ss.very_negative_count,
    ss.total_count,
    ss.very_positive_percentage,
    ss.positive_percentage,
    ss.neutral_percentage,
    ss.negative_percentage,
    ss.very_negative_percentage
FROM attractions a
LEFT JOIN sentiment_stats ss ON a.id = ss.attraction_id
ORDER BY a.id;
