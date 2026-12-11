select 
case when packs*pack_size<=reorder then 'LOW'
when packs*pack_size