-- Using the pre-defined helper function
SELECT
    stock_status(packs * pack_size, reorder_at) AS status,
    COUNT(*) AS items
FROM items
GROUP BY stock_status(packs * pack_size, reorder_at)
ORDER BY status ASC;