-- Drop the existing procedure and create a corrected version
DROP PROCEDURE IF EXISTS UpdateSentimentStats;

DELIMITER //

CREATE PROCEDURE UpdateSentimentStats(IN attraction_id_param INT)
BEGIN
    DECLARE very_pos_count INT DEFAULT 0;
    DECLARE pos_count INT DEFAULT 0;
    DECLARE neutral_count INT DEFAULT 0;
    DECLARE neg_count INT DEFAULT 0;
    DECLARE very_neg_count INT DEFAULT 0;
    DECLARE total_count INT DEFAULT 0;
    
    -- Count reviews by sentiment (fix the case sensitivity issue)
    SELECT 
        SUM(CASE WHEN LOWER(predicted_sentiment) = 'very positive' THEN 1 ELSE 0 END),
        SUM(CASE WHEN LOWER(predicted_sentiment) = 'positive' THEN 1 ELSE 0 END),
        SUM(CASE WHEN LOWER(predicted_sentiment) = 'neutral' THEN 1 ELSE 0 END),
        SUM(CASE WHEN LOWER(predicted_sentiment) = 'negative' THEN 1 ELSE 0 END),
        SUM(CASE WHEN LOWER(predicted_sentiment) = 'very negative' THEN 1 ELSE 0 END),
        COUNT(*)
    INTO very_pos_count, pos_count, neutral_count, neg_count, very_neg_count, total_count
    FROM reviews 
    WHERE attraction_id = attraction_id_param;
    
    -- Debug: Show what we found
    SELECT attraction_id_param as debug_attraction_id, 
           very_pos_count as debug_very_pos, 
           pos_count as debug_pos, 
           neutral_count as debug_neutral, 
           neg_count as debug_neg, 
           very_neg_count as debug_very_neg, 
           total_count as debug_total;
    
    -- Insert or update sentiment stats with proper calculations
    INSERT INTO sentiment_stats (
        attraction_id, 
        very_positive_count, 
        positive_count, 
        neutral_count, 
        negative_count, 
        very_negative_count, 
        total_count,
        very_positive_percentage,
        positive_percentage,
        neutral_percentage,
        negative_percentage,
        very_negative_percentage
    ) VALUES (
        attraction_id_param,
        very_pos_count,
        pos_count,
        neutral_count,
        neg_count,
        very_neg_count,
        total_count,
        CASE WHEN total_count > 0 THEN ROUND((very_pos_count * 100.0 / total_count), 2) ELSE 0 END,
        CASE WHEN total_count > 0 THEN ROUND((pos_count * 100.0 / total_count), 2) ELSE 0 END,
        CASE WHEN total_count > 0 THEN ROUND((neutral_count * 100.0 / total_count), 2) ELSE 0 END,
        CASE WHEN total_count > 0 THEN ROUND((neg_count * 100.0 / total_count), 2) ELSE 0 END,
        CASE WHEN total_count > 0 THEN ROUND((very_neg_count * 100.0 / total_count), 2) ELSE 0 END
    ) ON DUPLICATE KEY UPDATE
        very_positive_count = very_pos_count,
        positive_count = pos_count,
        neutral_count = neutral_count,
        negative_count = neg_count,
        very_negative_count = very_neg_count,
        total_count = total_count,
        very_positive_percentage = CASE WHEN total_count > 0 THEN ROUND((very_pos_count * 100.0 / total_count), 2) ELSE 0 END,
        positive_percentage = CASE WHEN total_count > 0 THEN ROUND((pos_count * 100.0 / total_count), 2) ELSE 0 END,
        neutral_percentage = CASE WHEN total_count > 0 THEN ROUND((neutral_count * 100.0 / total_count), 2) ELSE 0 END,
        negative_percentage = CASE WHEN total_count > 0 THEN ROUND((neg_count * 100.0 / total_count), 2) ELSE 0 END,
        very_negative_percentage = CASE WHEN total_count > 0 THEN ROUND((very_neg_count * 100.0 / total_count), 2) ELSE 0 END,
        updated_at = CURRENT_TIMESTAMP;
END //

DELIMITER ;

-- Now let's clear the bad data and recalculate
DELETE FROM sentiment_stats WHERE attraction_id = 1;

-- Run the fixed procedure
CALL UpdateSentimentStats(1);

-- Check the results
SELECT * FROM sentiment_stats WHERE attraction_id = 1;
