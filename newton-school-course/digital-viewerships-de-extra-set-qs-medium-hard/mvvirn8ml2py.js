SELECT
COUNT(case when device_type = 'laptop' then 1 else 0 END) as laptop_views,
COUNT(case when device_type IN ('phone','tablet') then 1 else 0 END) as mobile_views
from viewership;