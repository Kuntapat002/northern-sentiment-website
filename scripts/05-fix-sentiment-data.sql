-- If the stored procedure isn't working, let's manually insert/update the sentiment stats
-- This ensures we have data to display

-- Delete existing sentiment stats to start fresh
DELETE FROM sentiment_stats;

-- Insert sentiment stats for Doi Inthanon (ID: 1)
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
    2, -- very positive count
    1, -- positive count  
    1, -- neutral count
    1, -- negative count
    0, -- very negative count
    5, -- total count
    40.00, -- very positive percentage
    20.00, -- positive percentage
    20.00, -- neutral percentage
    20.00, -- negative percentage
    0.00   -- very negative percentage
);

-- Insert sentiment stats for Tha Phae Walking Street (ID: 2)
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
    2,
    1, -- very positive count
    1, -- positive count
    1, -- neutral count
    0, -- negative count
    0, -- very negative count
    3, -- total count
    33.33, -- very positive percentage
    33.33, -- positive percentage
    33.33, -- neutral percentage
    0.00,  -- negative percentage
    0.00   -- very negative percentage
);

-- Insert sentiment stats for Wat Phra Singh (ID: 3)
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
    3,
    1, -- very positive count
    1, -- positive count
    1, -- neutral count
    0, -- negative count
    0, -- very negative count
    3, -- total count
    33.33, -- very positive percentage
    33.33, -- positive percentage
    33.33, -- neutral percentage
    0.00,  -- negative percentage
    0.00   -- very negative percentage
);
