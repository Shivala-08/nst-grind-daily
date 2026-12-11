select 
case when packs*pack_size<=0 then 'OUT'
when packs*pack_size<=reorder_at then 'LOW'
when packs*pack_size>=reorder_at then 'OK'
END as status,
count(*) as items
from items

group by case when packs*pack_size<=0 then 'OUT'
when packs*pack_size<=reorder_at then 'LOW'

when packs*pack_size>=reorder_at then 'OK'
END
Order by status ;