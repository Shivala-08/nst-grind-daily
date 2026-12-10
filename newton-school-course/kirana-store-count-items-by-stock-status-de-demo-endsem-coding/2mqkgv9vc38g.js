select 
stock_status(packs,pack_size,reoder_at) as status,
count(*) AS items
from items