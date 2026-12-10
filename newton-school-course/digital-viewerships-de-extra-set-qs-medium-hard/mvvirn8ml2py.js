SELECT
SUM(case when device_type = 'laptop' then 1 else 0) as laptop_views,
SUM(case when device_type IN ('phone','tablet') then 1 else 0 ) as mobile_views
from viewership;