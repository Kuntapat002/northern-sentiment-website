-- Insert sample attractions
INSERT INTO attractions (title, description, category, location, opening_hours, contact_phone, website_url, tier, sentiment_score, total_reviews) VALUES
('Doi Inthanon National Park', 'Experience the best of Chiang Mai with a visit to Doi Inthanon National Park, the highest point in Thailand. Embark on an exciting journey filled with nature, culture, temples and stunning views.', 'Nature', 'Chom Thong District, Chiang Mai', '6:00 AM - 6:00 PM', '+66 53 286 728', 'https://www.dnp.go.th', 'S', 95.00, 2847),
('Tha Phae Walking Street', 'Thapae Walking Street is the most famous and largest walking street in Chiang Mai. It sells local products, accessories, clothes, souvenirs, bags, scarves, fashion products, and local food.', 'Markets', 'Tha Phae Road, Chiang Mai', '6:00 PM - 12:00 AM (Sunday only)', '+66 53 248 604', 'https://www.chiangmai-tourism.com', 'S', 92.00, 1923),
('Wat Phra Singh', 'A Buddhist temple in Chiang Mai, Thailand. It is a royal temple of the highest grade, a status it shares with only six other temples.', 'Temples', 'Sam Lan Road, Phra Singh, Mueang Chiang Mai', '6:00 AM - 6:00 PM', '+66 53 281 297', 'https://www.watphrasingh.org', 'A', 88.00, 3156),
('Chiang Mai Night Bazaar', 'Famous night market offering local handicrafts, clothing, and street food in a vibrant atmosphere.', 'Markets', 'Chang Khlan Road, Chiang Mai', '6:00 PM - 12:00 AM', '+66 53 272 153', 'https://www.nightbazaar.co.th', 'A', 85.00, 2234),
('Elephant Nature Park', 'Ethical elephant sanctuary focused on rescue and rehabilitation of elephants.', 'Nature', 'Mae Taeng District, Chiang Mai', '9:00 AM - 5:00 PM', '+66 53 272 855', 'https://www.elephantnaturepark.org', 'A', 87.00, 1876),
('Wat Chedi Luang', 'Historic temple complex featuring ancient ruins and traditional Lanna architecture.', 'Temples', 'Phra Pok Klao Road, Phra Singh, Mueang Chiang Mai', '6:00 AM - 6:00 PM', '+66 53 276 140', 'https://www.watchediluang.com', 'B', 78.00, 1654),
('Chiang Mai Zoo', 'Large zoo with diverse wildlife and panda exhibit.', 'Family', 'Huay Kaew Road, Suthep, Mueang Chiang Mai', '8:00 AM - 5:00 PM', '+66 53 221 179', 'https://www.chiangmaizoo.com', 'B', 75.00, 1432),
('Art in Paradise', '3D art museum with interactive exhibits.', 'Museums', 'Chang Khlan Road, Chiang Mai', '9:00 AM - 9:00 PM', '+66 53 200 999', 'https://www.artinparadise.co.th', 'C', 65.00, 987);

-- Insert sample reviews for Doi Inthanon National Park
INSERT INTO reviews (attraction_id, source, text_review, predicted_sentiment, review_date) VALUES
(1, 'Google Maps', 'Absolutely breathtaking! The views from the summit are incredible and the twin pagodas are stunning. The drive up is scenic and there are plenty of hiking trails. A must-visit when in Chiang Mai!', 'Very positive', '2024-01-15'),
(1, 'TripAdvisor', 'Great national park with beautiful waterfalls and mountain views. The weather can be quite cool at the top, so bring a jacket. Worth the trip for nature lovers.', 'Positive', '2024-01-10'),
(1, 'Google Maps', 'Nice place to visit but can get quite crowded during peak season. The entrance fee is reasonable and there are decent facilities. Good for a day trip.', 'Neutral', '2024-01-08'),
(1, 'TripAdvisor', 'The road to get there is quite winding and can be challenging for some drivers. Limited parking space and can be very busy on weekends.', 'Negative', '2024-01-05'),

-- Insert sample reviews for Tha Phae Walking Street
(2, 'Google Maps', 'Amazing street market with incredible variety of local products. The food is fantastic and the atmosphere is vibrant. Perfect for evening strolls!', 'Very positive', '2024-01-12'),
(2, 'TripAdvisor', 'Good selection of souvenirs and local crafts. Prices are reasonable if you bargain. Gets very crowded but thats part of the experience.', 'Positive', '2024-01-09'),
(2, 'Google Maps', 'Typical tourist market. Some interesting items but also a lot of mass-produced stuff. Food stalls are decent.', 'Neutral', '2024-01-07'),

-- Insert sample reviews for Wat Phra Singh
(3, 'TripAdvisor', 'Beautiful temple with stunning architecture. The golden Buddha statue is magnificent. Very peaceful and spiritual atmosphere.', 'Very positive', '2024-01-14'),
(3, 'Google Maps', 'Well-maintained temple with rich history. The murals are beautiful and the grounds are peaceful. Worth visiting for cultural experience.', 'Positive', '2024-01-11'),
(3, 'TripAdvisor', 'Nice temple but can get crowded with tour groups. The architecture is impressive but similar to other temples in the area.', 'Neutral', '2024-01-06');
