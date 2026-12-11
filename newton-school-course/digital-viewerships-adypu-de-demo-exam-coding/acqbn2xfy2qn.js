SELECT
    platform,
    COUNT(*) AS total_views,
    SUM(CASE
        WHEN status = 'Success' THEN 1
        ELSE 0
    END) AS successful_views
FROM viewership
GROUP BY platform;