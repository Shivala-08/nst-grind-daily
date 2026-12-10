select 
SUM(case when packs*pack_size<reorder_at then 1 else 0 END) as 'LOW',
SUM(case when packs*pack_size>reorder_at then 1 else 0 END) as 'OK',
SUM(case when packs = 0 then 1 else 0 END) as 'OUT'
from items,
group by