select 
sum(case when device_type = 'laptop' then 1 else 0) as "laptop_views"
sum(case when device_type = 'mobile' then 1 when device_type = 'tablet' else 0 ) as "mobile_views"