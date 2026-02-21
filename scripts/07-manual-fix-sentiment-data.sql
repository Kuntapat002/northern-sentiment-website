-- If the stored procedure still doesn't work, let's manually fix the data
-- Based on your debug API showing: 1 Very positive, 1 Positive, 1 Neutral, 1 Negative (4 total)

DELETE FROM sentiment_stats WHERE attraction_id = 1;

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
    1,
    1,  -- very positive count
    1,  -- positive count
    1,  -- neutral count
    1,  -- negative count
    0,  -- very negative count
    4,  -- total count
    25.00,  -- very positive percentage (1/4 * 100)
    25.00,  -- positive percentage (1/4 * 100)
    25.00,  -- neutral percentage (1/4 * 100)
    25.00,  -- negative percentage (1/4 * 100)
    0.00    -- very negative percentage (0/4 * 100)
);

-- Verify the data
SELECT 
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
FROM sentiment_stats 
WHERE attraction_id = 1;
