select 
sum(case when device_type = 'laptop' then 1 else 0) as "laptop_views",
SUM(case when device_type = 'phone' then 1 when device_type = 'tablet' else 0 ) as "mobile_views"
from viewership;