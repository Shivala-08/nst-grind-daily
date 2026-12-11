select 
case when packs*pack_size<=reorder_at then 'LOW'
when packs*pack_size