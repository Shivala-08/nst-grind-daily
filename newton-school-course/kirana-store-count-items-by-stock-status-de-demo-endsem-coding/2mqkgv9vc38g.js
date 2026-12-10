select 
stock_status(packs,pack_size,reorder_at) as status,
count(*) AS items
from items
Group BY stock_status(packs*pack_size,reorder_at)
Order by status asc;