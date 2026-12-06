# X Timeline Archive

把若干 X 账号的原创帖归档成静态站点：可按账号、日期、关键词、是否带图筛选，按发布时间或浏览量排序，并查看每日发帖量与每日浏览量图表。

- `index.html` 首页
- `all.html` 合并时间线
- `users/*.html` 各账号页
- `data/` 帖子与账号数据
- `build_site.py` 从各账号项目重建站点

时间戳来自 X 帖子接口的 `created_at`，未使用 Snowflake ID 推算。
