-- Using CASE WHEN directly
SELECT
    CASE
        WHEN packs * pack_size <= 0 THEN 'OUT'
        WHEN packs * pack_size <= reorder_at THEN 'LOW'
        ELSE 'OK'
    END AS status,
    COUNT(*) AS items
FROM items
GROUP BY
    CASE
        WHEN packs * pack_size <= 0 THEN 'OUT'
        WHEN packs * pack_size <= reorder_at THEN 'LOW'
        ELSE 'OK'
    END
ORDER BY status ASC;