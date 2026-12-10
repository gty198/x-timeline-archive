#!/usr/bin/env python3
import json
import os
import shutil
from datetime import datetime
from zoneinfo import ZoneInfo

ROOT = os.path.dirname(os.path.abspath(__file__))
BASE = os.path.dirname(ROOT)
DEFAULT_TZ = ZoneInfo("America/New_York")

USERS = [
    {
        "key": "wubuke_",
        "name": "吴不可",
        "handle": "@wubuke_",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2106395978903560192/3jhRMdP2_400x400.jpg",
        "bio": "大厂运营｜INTJ\n关注AI时代普通人的机会与变化",
        "color": "#2d6a4f",
        "source": "wubuke_site",
        "note": "2026 年 10—11 月",
    },
    {
        "key": "wangdawang",
        "name": "王大王",
        "handle": "@WangDaWang123",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2106409269310439424/cM8fEzbP_400x400.jpg",
        "bio": "🔎 互联网野生观察员\n🧠 人性｜🌍 社会｜❤️ 情感｜💼 职场\n不只看热闹，更想看门道。\n观察现实，拆解人性。",
        "color": "#1f4e79",
        "source": "wangdawang_site",
        "note": "最近 55 天",
    },
    {
        "key": "xiaolikpo",
        "name": "🌻甜豆儿",
        "handle": "@xiaolikpo",
        "verified": False,
        "avatar": "https://pbs.twimg.com/profile_images/2104487997811068928/g8ADzC38_400x400.jpg",
        "bio": "🌷80后职场妈妈 | 分享饮食、运动、带娃日常\n不谈大道理，只聊女性成长与情绪自愈\n先爱自己，再爱生活，陪你一起慢慢变好",
        "color": "#b34a6b",
        "source": "xiaolikpo_site",
        "note": "最近 51 天",
    },
    {
        "key": "bqk002",
        "name": "Bitker",
        "handle": "@bqk002",
        "verified": False,
        "avatar": "https://pbs.twimg.com/profile_images/1863840197231915008/lCEbBjsF_400x400.jpg",
        "bio": "美股长牛\nWeb3|BTC|ETH|SOL\n持仓主流币，坚定持有，不动摇\n-------------------------------\n不太正经，废话连篇！！！",
        "color": "#6b4fa8",
        "source": "bqk002_site",
        "note": "最近 50 天",
    },
    {
        "key": "wanger985",
        "name": "笨笨",
        "handle": "@wanger985",
        "verified": False,
        "avatar": "https://pbs.twimg.com/profile_images/2104011775410884608/tKF2XIby_400x400.jpg",
        "bio": "翻斗花园神评段子手笨笨\n专注于段子分享不低俗搞黄\n关注我，你有福啦！\nFKM",
        "color": "#c47a1a",
        "source": "wanger_site",
        "note": "10 月 19 日往前 15 天",
    },
    {
        "key": "wanluo01",
        "name": "万落（爱用ai版）",
        "handle": "@wanluo01",
        "verified": False,
        "avatar": "https://pbs.twimg.com/profile_images/2084888400566652928/PidPa9M8_400x400.jpg",
        "bio": "用储蓄投资积累，用圈子换信息，用时间换空间。",
        "color": "#2f6f6a",
        "source": "wanluo_site",
        "note": "最近 61 天",
    },
    {
        "key": "yuxiaoyu8899",
        "name": "洋洋洋",
        "handle": "@yuxiaoyu8899",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/1973176339390996480/Kh552oON_400x400.jpg",
        "bio": "看世界 找自己\n加密菜鸟的日志\nWeb3爱好者 空投调研\n自媒体🌸 X创作者🌸",
        "color": "#5a6b2f",
        "source": "yuxiaoyu_site",
        "note": "最近 42 天",
    },
    {
        "key": "sienna07_",
        "name": "Bella",
        "handle": "@Sienna07_",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2109485654308777985/Tf7wpWpi_400x400.jpg",
        "bio": "👩‍🎓在校大学生｜研究赚钱｜X涨粉｜跨境电商\n❣️分享喜欢的一切\n找寻在AI时代该做的事\n自用vpn推荐⬇️高性价比稳定",
        "color": "#8a4b2f",
        "source": "sienna_site",
        "note": "10 月 12 日 — 12 月 2 日",
    },
    {
        "key": "9ovovov",
        "name": "摇一摇",
        "handle": "@9ovovov",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2112820822259953664/ttf_QpeK_400x400.jpg",
        "bio": "摇一摇｜美食测评师\n吃遍人间烟火气｜DY 百万粉博主\n每日分享创作段子｜每日分享制作美食",
        "color": "#3f6d8e",
        "source": "x9_site",
        "note": "最近 38 天",
    },
    {
        "key": "juanus0914",
        "name": "Juan0914",
        "handle": "@JuanUS0914",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2110096992290394113/2227J9L9_400x400.jpg",
        "bio": "Stock + Option Trading， Wall Street IB,\n网聚人的力量！",
        "color": "#7b5e3b",
        "source": "juan_site",
        "note": "最近 55 天",
    },
    {
        "key": "feishutoday",
        "name": "feishu",
        "handle": "@feishutoday",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2073780213981560833/_4_3vpDH_400x400.jpg",
        "bio": "喜欢闲聊和分享一些ai资讯。",
        "color": "#4a5b8c",
        "source": "feishu_site",
        "note": "9 月 2 日 — 11 月 18 日",
        "tz": "Asia/Shanghai",
    },
    {
        "key": "luchenyouwan",
        "name": "鹿尘",
        "handle": "@Luchenyouwan",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2115055721868062720/VFNMN8gM_400x400.jpg",
        "bio": "向优秀的人学习， 向对的人靠拢！\nLearn from the outstanding and align with the right.\n勇敢的人，先享受世界！\n 一起分享！一起成长！一起快乐！",
        "color": "#7a3f2a",
        "source": "luchen_site",
        "note": "最近 41 天",
        "tz": "Asia/Shanghai",
    },
    {
        "key": "i52077",
        "name": "张师傅",
        "handle": "@i52077",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2120775035187347456/weEIekXF_400x400.jpg",
        "bio": "A free man",
        "color": "#3f6b57",
        "source": "i52077_site",
        "note": "10 月 22 日 — 12 月 7 日",
        "tz": "Asia/Shanghai",
    },
    {
        "key": "j4kcdq",
        "name": "Dzy",
        "handle": "@j4kcdq",
        "verified": True,
        "avatar": "https://pbs.twimg.com/profile_images/2103421432818761728/xrczsCvC_400x400.jpg",
        "bio": "AI研究   |  干货分享  |  最新信息  |  踩坑避雷\n世事千面，皆有来处\n一个不知名的vibecoding用户",
        "color": "#5a4a7a",
        "source": "j4_site",
        "note": "11 月 3 日 — 11 月 19 日",
        "tz": "Asia/Shanghai",
    },
]

CN_NUM = {1: "一", 2: "两", 3: "三", 4: "四", 5: "五", 6: "六", 7: "七", 8: "八", 9: "九", 10: "十", 11: "十一", 12: "十二"}
COUNT_CN = CN_NUM.get(len(USERS), str(len(USERS)))


def tz_of(user):
    return ZoneInfo(user.get("tz") or "America/New_York")


def local_day(iso, tz=DEFAULT_TZ):
    return datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(tz).strftime("%Y-%m-%d")


def md_label(day):
    d = datetime.strptime(day, "%Y-%m-%d")
    return f"{d.month} 月 {d.day} 日"


def main():
    posts = []
    for user in USERS:
        src = os.path.join(BASE, user["source"], "posts.json")
        with open(src, encoding="utf-8") as fh:
            items = json.load(fh)
        for p in items:
            p["u"] = user["key"]
            p["text"] = p.get("text") or ""
            posts.append(p)

    ids = {p["id"] for p in posts}
    assert len(ids) == len(posts), "duplicate post ids"

    posts.sort(key=lambda p: p["time"], reverse=True)

    per_user = {}
    for user in USERS:
        items = [p for p in posts if p["u"] == user["key"]]
        tz = tz_of(user)
        days = sorted({local_day(p["time"], tz) for p in items})
        user["count"] = len(items)
        user["days"] = len(days)
        user["views"] = sum(p.get("views") or 0 for p in items)
        user["likes"] = sum(p.get("likes") or 0 for p in items)
        user["media"] = sum(len(p.get("media") or []) for p in items)
        user["first"] = md_label(days[0])
        user["last"] = md_label(days[-1])
        user["range"] = f"{user['first']} — {user['last']}"
        user["dayFrom"] = days[0]
        user["dayTo"] = days[-1]
        per_user[user["key"]] = items

    tz_by_key = {u["key"]: tz_of(u) for u in USERS}
    all_days = sorted({local_day(p["time"], tz_by_key[p["u"]]) for p in posts})
    totals = {
        "count": len(posts),
        "days": len(all_days),
        "views": sum(p.get("views") or 0 for p in posts),
        "likes": sum(p.get("likes") or 0 for p in posts),
        "media": sum(len(p.get("media") or []) for p in posts),
        "first": md_label(all_days[0]),
        "last": md_label(all_days[-1]),
    }

    os.makedirs(os.path.join(ROOT, "data"), exist_ok=True)
    with open(os.path.join(ROOT, "data", "posts.js"), "w", encoding="utf-8") as fh:
        fh.write("window.POSTS = ")
        json.dump(posts, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")

    with open(os.path.join(ROOT, "data", "users.js"), "w", encoding="utf-8") as fh:
        fh.write("window.USERS = ")
        json.dump(USERS, fh, ensure_ascii=False, separators=(",", ":"))
        fh.write(";\n")

    nav_users = "".join(
        f'<a href="{{base}}users/{u["key"]}.html" data-nav-user="{u["key"]}">'
        f'<img src="{u["avatar"]}" alt="" loading="lazy" referrerpolicy="no-referrer">'
        f'<span>{u["name"]}</span><em>{u["count"]:,}</em></a>'
        for u in USERS
    )

    def nav(base, active):
        def cls(name):
            return ' class="active"' if name == active else ""
        return f"""
<header class="site-nav">
  <div class="wrap nav-inner">
    <a class="brand" href="{base}index.html"><span class="brand-mark">X</span><span>Timeline Archive</span></a>
    <nav class="nav-links">
      <a href="{base}index.html"{cls("home")}>首页</a>
      <a href="{base}all.html"{cls("all")}>全部动态</a>
      <details class="nav-drop">
        <summary{cls("users")}>账号 <span class="caret">▾</span></summary>
        <div class="nav-menu">{nav_users.format(base=base)}</div>
      </details>
    </nav>
  </div>
</header>"""

    def head(title, base, desc=""):
        return f"""<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <meta name="description" content="{desc}">
  <title>{title}</title>
  <link rel="stylesheet" href="{base}assets/site.css?v=14">
</head>"""

    def footer(base, extra="", stat=None, label="数据范围", tz_label="各账号本地时区"):
        stat = stat or totals
        extra_html = f"{extra} · " if extra else ""
        return f"""
  <footer class="wrap site-footer">
    <div class="foot-row"><span>{label}：2026 年 {stat["first"]} — {stat["last"]}（{tz_label}）</span><span>共 <code id="footCount">{stat["count"]:,}</code> 条帖子 · <code id="footDays">{stat["days"]}</code> 个发布日</span></div>
    <div class="foot-row"><span>时间戳来自 X 帖子接口 <code>created_at</code>，未使用 Snowflake ID 推算。</span><span>{extra_html}<a href="{base}index.html">返回首页</a></span></div>
  </footer>
  <a class="to-top" href="#top" aria-label="回到顶部" title="回到顶部">↑</a>
"""

    def scripts(base, inline):
        return f"""
  <script src="{base}data/users.js?v=14"></script>
  <script src="{base}data/posts.js?v=14"></script>
  <script>{inline}</script>
  <script src="{base}assets/app.js?v=14"></script>
</body>
</html>"""

    # ---------- home ----------
    home = head(f"X Timeline Archive · {COUNT_CN}位作者的时间线", "", f"{COUNT_CN} 位 X 作者的公开发帖档案，完整时间戳、原文、图片与互动数据。")
    home += f"""
<body class="page-home">
<div id="top"></div>
{nav("", "home")}
<header class="hero home-hero">
  <div class="wrap hero-inner">
    <div class="eyebrow">X timeline archive · 2026</div>
    <h1 class="hero-title">{COUNT_CN}位作者，<br><span>一条时间线。</span></h1>
    <p class="hero-sub">把 {len(USERS)} 位 X 作者的公开发帖收进同一个档案馆：完整时间戳、原文、图片与互动数据，按账号、日期和浏览量自由筛选。</p>
    <div class="stats" id="homeStats"></div>
  </div>
</header>
<main class="wrap">
  <section class="section-head">
    <div><h2>账号</h2><p>点击进入单独的时间线，或从全部动态里混合浏览。</p></div>
    <a class="text-link" href="all.html">全部动态 →</a>
  </section>
  <div class="user-grid" id="userGrid"></div>
  <section class="section-head">
    <div><h2>最新动态</h2><p>每位作者最新 2 条，合并后按发布时间倒序。</p></div>
    <a class="text-link" href="all.html">查看全部 {totals["count"]:,} 条 →</a>
  </section>
  <section class="timeline latest" id="latest" aria-live="polite"></section>
  <div class="home-cta"><a class="btn-primary" href="all.html">进入全部动态</a></div>
</main>
{footer("")}
{scripts("", 'window.SITE_BASE = ""; window.PAGE_USER = null;')}"""
    with open(os.path.join(ROOT, "index.html"), "w", encoding="utf-8") as fh:
        fh.write(home)

    # ---------- feed pages ----------
    def feed_page(user=None):
        is_all = user is None
        base = "" if is_all else "../"
        if is_all:
            title = "全部动态 · X Timeline Archive"
            hero = f"""
<header class="hero compact">
  <div class="wrap hero-inner">
    <div class="eyebrow">All accounts · merged timeline</div>
    <div class="profile-row">
      <div class="avatar-stack">{"".join(f'<img src="{u["avatar"]}" alt="{u["name"]}" referrerpolicy="no-referrer">' for u in USERS)}</div>
      <div>
        <h1 class="profile-name">全部动态</h1>
        <div class="handle">{len(USERS)} 位作者 · {totals["count"]:,} 条帖子</div>
      </div>
    </div>
    <p class="bio">{len(USERS)} 个账号合并时间线。可按账号、日期、关键词、是否带图筛选，按发布时间或浏览量排序。</p>
    <div class="range-line">
      <span class="range-pill">2026 年 {totals["first"]} — {totals["last"]} · {totals["days"]} 个发布日</span>
      <span class="capture-note">时间戳来自 X 帖子接口 created_at · 各账号本地时区</span>
    </div>
    <div class="stats" id="stats"></div>
  </div>
</header>"""
            chips = '<div class="chips" id="userChips" aria-label="按账号筛选"></div>'
            script = 'window.SITE_BASE = ""; window.PAGE_USER = null;'
            body_class = "page-all"
        else:
            title = f"{user['name']} {user['handle']} · X Timeline Archive"
            badge = '<span class="verified" title="X 认证账号">✓</span>' if user["verified"] else ""
            hero = f"""
<header class="hero compact" style="--user-color:{user["color"]}">
  <div class="wrap hero-inner">
    <div class="eyebrow">Account archive · {user["handle"]}</div>
    <div class="profile-row">
      <img class="avatar" src="{user["avatar"]}" alt="{user["name"]}头像" referrerpolicy="no-referrer">
      <div>
        <h1 class="profile-name">{user["name"]}</h1>
        <div class="handle">{user["handle"]} {badge}</div>
      </div>
    </div>
    <p class="bio">{user["bio"]}</p>
    <div class="range-line">
      <span class="range-pill">{user["range"]} · {user["days"]} 个发布日</span>
      <span class="capture-note">时间戳来自 X 帖子接口 created_at · {user.get("tz") or "America/New_York"}</span>
    </div>
    <div class="stats" id="stats"></div>
  </div>
</header>"""
            chips = ""
            script = f'window.SITE_BASE = "../"; window.PAGE_USER = {json.dumps(user["key"])};'
            body_class = "page-user"

        desc = f"{totals['count']:,} 条 X 帖子档案。" if is_all else f"{user['count']:,} 条 {user['handle']} 的帖子档案。"
        html = head(title, base, desc)
        html += f"""
<body class="{body_class}">
<div id="top"></div>
{nav(base, "all" if is_all else "users")}
{hero}
<main class="wrap">
  {chips}
  <div class="toolbar">
    <label class="search-wrap">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
        <circle cx="11" cy="11" r="7"></circle>
        <path d="m20 20-3.5-3.5"></path>
      </svg>
      <input class="search" id="search" type="search" placeholder="搜索正文、作者或关键词…" autocomplete="off">
    </label>
    <select class="control" id="daySelect" aria-label="按日期筛选"></select>
    <label class="toggle"><input type="checkbox" id="mediaOnly"> 只看带图</label>
    <select class="control" id="sort" aria-label="排序方式">
      <option value="new">最新优先</option>
      <option value="old">最早优先</option>
      <option value="views-desc">浏览量：高 → 低</option>
      <option value="views-asc">浏览量：低 → 高</option>
    </select>
    <button class="icon-btn" id="exportBtn" type="button">导出 JSON</button>
  </div>

  <section class="chart-card" aria-label="每日发帖量">
    <div class="chart-head"><h2>每日发帖量</h2><span id="chartNote"></span></div>
    <div class="chart-scroll"><div class="chart" id="chart"></div></div>
  </section>

  <section class="chart-card" aria-label="每日浏览量">
    <div class="chart-head"><h2>每日浏览量</h2><span id="viewsChartNote"></span></div>
    <div class="chart-scroll"><div class="chart views" id="viewsChart"></div></div>
  </section>

  <section class="timeline" id="timeline" aria-live="polite"></section>
  <div class="load-more-wrap"><button class="icon-btn" id="loadMore" type="button">加载更多</button></div>
</main>
{footer(base, "账号：" + user["handle"] if not is_all else f"{len(USERS)} 个账号", None if is_all else {"first": user["first"], "last": user["last"], "count": user["count"], "days": user["days"]}, "数据范围" if is_all else "本页数据范围", "各账号本地时区" if is_all else (user.get("tz") or "America/New_York"))}
{scripts(base, script)}"""
        return html

    with open(os.path.join(ROOT, "all.html"), "w", encoding="utf-8") as fh:
        fh.write(feed_page(None))
    for user in USERS:
        with open(os.path.join(ROOT, "users", f"{user['key']}.html"), "w", encoding="utf-8") as fh:
            fh.write(feed_page(user))

    mirror = os.path.expanduser("~/xall-site")
    if os.path.isdir(mirror) and os.path.abspath(mirror) != os.path.abspath(ROOT):
        shutil.copytree(
            ROOT, mirror, dirs_exist_ok=True,
            ignore=shutil.ignore_patterns(".git", "__pycache__", "preview*.png"),
        )

    print(json.dumps({"posts": totals, "users": [{k: u[k] for k in ("key", "count", "days", "views", "range")} for u in USERS]}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
