-- Let's directly insert the correct sentiment data for attraction ID 1
-- First, delete any existing data
DELETE FROM sentiment_stats WHERE attraction_id = 1;

-- Insert the correct data based on what we saw in the debug API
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
    very_negative_percentage,
    updated_at
) VALUES (
    1,                    -- attraction_id
    1,                    -- very_positive_count
    1,                    -- positive_count  
    1,                    -- neutral_count
    1,                    -- negative_count
    0,                    -- very_negative_count
    4,                    -- total_count
    25.00,                -- very_positive_percentage
    25.00,                -- positive_percentage
    25.00,                -- neutral_percentage
    25.00,                -- negative_percentage
    0.00,                 -- very_negative_percentage
    NOW()                 -- updated_at
);

-- Verify the insert worked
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

-- Also check what the API query will return
SELECT 
    a.id,
    a.title,
    COALESCE(ss.very_positive_percentage, 0) as very_positive_percentage,
    COALESCE(ss.positive_percentage, 0) as positive_percentage,
    COALESCE(ss.neutral_percentage, 0) as neutral_percentage,
    COALESCE(ss.negative_percentage, 0) as negative_percentage,
    COALESCE(ss.very_negative_percentage, 0) as very_negative_percentage,
    COALESCE(ss.total_count, 0) as review_count
FROM attractions a
LEFT JOIN sentiment_stats ss ON a.id = ss.attraction_id
WHERE a.id = 1;
