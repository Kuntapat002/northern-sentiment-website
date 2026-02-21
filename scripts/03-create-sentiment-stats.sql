-- Create a procedure to update sentiment statistics
DELIMITER //

CREATE PROCEDURE UpdateSentimentStats(IN attraction_id_param INT)
BEGIN
    DECLARE very_pos_count INT DEFAULT 0;
    DECLARE pos_count INT DEFAULT 0;
    DECLARE neutral_count INT DEFAULT 0;
    DECLARE neg_count INT DEFAULT 0;
    DECLARE very_neg_count INT DEFAULT 0;
    DECLARE total_count INT DEFAULT 0;
    
    -- Count reviews by sentiment
    SELECT 
        SUM(CASE WHEN predicted_sentiment = 'Very positive' THEN 1 ELSE 0 END),
        SUM(CASE WHEN predicted_sentiment = 'Positive' THEN 1 ELSE 0 END),
        SUM(CASE WHEN predicted_sentiment = 'Neutral' THEN 1 ELSE 0 END),
        SUM(CASE WHEN predicted_sentiment = 'Negative' THEN 1 ELSE 0 END),
        SUM(CASE WHEN predicted_sentiment = 'Very negative' THEN 1 ELSE 0 END),
        COUNT(*)
    INTO very_pos_count, pos_count, neutral_count, neg_count, very_neg_count, total_count
    FROM reviews 
    WHERE attraction_id = attraction_id_param;
    
    -- Insert or update sentiment stats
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
        CASE WHEN total_count > 0 THEN (very_pos_count * 100.0 / total_count) ELSE 0 END,
        CASE WHEN total_count > 0 THEN (pos_count * 100.0 / total_count) ELSE 0 END,
        CASE WHEN total_count > 0 THEN (neutral_count * 100.0 / total_count) ELSE 0 END,
        CASE WHEN total_count > 0 THEN (neg_count * 100.0 / total_count) ELSE 0 END,
        CASE WHEN total_count > 0 THEN (very_neg_count * 100.0 / total_count) ELSE 0 END
    ) ON DUPLICATE KEY UPDATE
        very_positive_count = very_pos_count,
        positive_count = pos_count,
        neutral_count = neutral_count,
        negative_count = neg_count,
        very_negative_count = very_neg_count,
        total_count = total_count,
        very_positive_percentage = CASE WHEN total_count > 0 THEN (very_pos_count * 100.0 / total_count) ELSE 0 END,
        positive_percentage = CASE WHEN total_count > 0 THEN (pos_count * 100.0 / total_count) ELSE 0 END,
        neutral_percentage = CASE WHEN total_count > 0 THEN (neutral_count * 100.0 / total_count) ELSE 0 END,
        negative_percentage = CASE WHEN total_count > 0 THEN (neg_count * 100.0 / total_count) ELSE 0 END,
        very_negative_percentage = CASE WHEN total_count > 0 THEN (very_neg_count * 100.0 / total_count) ELSE 0 END,
        updated_at = CURRENT_TIMESTAMP;
END //

DELIMITER ;

-- Update sentiment stats for all attractions
CALL UpdateSentimentStats(1);
CALL UpdateSentimentStats(2);
CALL UpdateSentimentStats(3);
