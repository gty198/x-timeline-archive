(() => {
  const USERS = Array.isArray(window.USERS) ? window.USERS : [];
  const byKey = Object.fromEntries(USERS.map(u => [u.key, u]));
  const ALL = (Array.isArray(window.POSTS) ? window.POSTS : []).map(p => ({
    ...p,
    author: byKey[p.u] || { key: p.u, name: p.u, handle: "@" + p.u, avatar: "" }
  }));

  const PAGE_USER = window.PAGE_USER || null;
  const BASE = window.SITE_BASE || "";
  const TZ = ((USERS.find(u => u.key === PAGE_USER) || {}).tz) || "America/New_York";
  const PAGE_SIZE = 60;

  const fmtCache = new Map();
  function fmtFor(tz) {
    if (!fmtCache.has(tz)) {
      fmtCache.set(tz, {
        dtf: new Intl.DateTimeFormat("zh-CN", {
          timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit",
          hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
        }),
        dayFmt: new Intl.DateTimeFormat("en-CA", {
          timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit"
        })
      });
    }
    return fmtCache.get(tz);
  }
  const dayLabelFmt = new Intl.DateTimeFormat("zh-CN", {
    timeZone: TZ, year: "numeric", month: "long", day: "numeric", weekday: "short"
  });
  const nf = new Intl.NumberFormat("zh-CN");
  const $ = (sel) => document.querySelector(sel);

  const esc = (s) => String(s)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");

  function compact(n) {
    n = Number(n) || 0;
    if (n >= 1e8) return (n / 1e8).toFixed(1).replace(/\.0$/, "") + "亿";
    if (n >= 1e4) return (n / 1e4).toFixed(1).replace(/\.0$/, "") + "万";
    return nf.format(n);
  }

  function dateParts(iso, tz = TZ) {
    const { dtf, dayFmt } = fmtFor(tz);
    const d = new Date(iso);
    const parts = Object.fromEntries(dtf.formatToParts(d).map(p => [p.type, p.value]));
    const hour24 = Number(parts.hour) % 24;
    const period = hour24 < 12 ? "上午" : "下午";
    const hour12 = hour24 % 12 || 12;
    const time = `${period}${hour12}:${parts.minute}`;
    const displayDate = `${parts.year}年${Number(parts.month)}月${Number(parts.day)}日`;
    return {
      date: displayDate,
      time,
      full: `${time} · ${displayDate}`,
      exact: `${time}:${parts.second} · ${displayDate}`,
      day: dayFmt.format(d)
    };
  }

  const ptz = (p) => (p.author && p.author.tz) || TZ;

  function linkify(text) {
    let html = esc(text);
    html = html.replace(/https?:\/\/[^\s<]+/g, (url) => {
      const clean = url.replace(/[),.;，。；、]+$/g, "");
      const tail = url.slice(clean.length);
      return `<a href="${clean}" target="_blank" rel="noopener noreferrer">${clean}</a>${tail}`;
    });
    html = html.replace(/(^|[^\w@])@([A-Za-z0-9_]{1,15})/g, (m, pre, user) =>
      `${pre}<a href="https://x.com/${user}" target="_blank" rel="noopener noreferrer">@${user}</a>`);
    html = html.replace(/(^|\s)#([^\s#<]+)/g, (m, pre, tag) =>
      `${pre}<a href="https://x.com/hashtag/${encodeURIComponent(tag)}" target="_blank" rel="noopener noreferrer">#${tag}</a>`);
    return html;
  }

  function metricSvg(kind) {
    const paths = {
      reply: '<path d="M21 11.5a8.4 8.4 0 0 1-8.5 8.3 9.5 9.5 0 0 1-3.8-.8L3 21l1.7-4.2a8 8 0 0 1-1.2-4.3A8.4 8.4 0 0 1 12 4.2a8.4 8.4 0 0 1 9 7.3Z"/>',
      repost: '<path d="M17 2.5 21 6l-4 3.5V7H8a3 3 0 0 0-3 3v2H3V10a5 5 0 0 1 5-5h9V2.5ZM3 18l4-3.5V17h9a3 3 0 0 0 3-3v-2h2v2a5 5 0 0 1-5 5H7v2.5L3 18Z"/>',
      like: '<path d="M12 20.5S3.5 15.4 3.5 9.5A4.7 4.7 0 0 1 8.2 4.8c1.6 0 3 .9 3.8 2.2.8-1.3 2.2-2.2 3.8-2.2a4.7 4.7 0 0 1 4.7 4.7c0 5.9-8.5 11-8.5 11Z"/>',
      bookmark: '<path d="M6 3.5h12v18l-6-4.2-6 4.2v-18Z"/>',
      view: '<path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[kind] || ""}</svg>`;
  }

  function mediaHtml(post) {
    if (!post.media || !post.media.length) return "";
    const visible = post.media.slice(0, 4);
    const more = post.media.length - visible.length;
    const cls = visible.length === 1 ? "media one" : "media";
    return `<div class="${cls}">${visible.map((src, i) => {
      const href = (post.photos && post.photos[i]) || post.url;
      const overlay = more > 0 && i === visible.length - 1 ? `<span class="more">+${more}</span>` : "";
      return `<a href="${href}" target="_blank" rel="noopener noreferrer" title="在 X 查看图片">
        <img src="${src}?name=small" alt="帖子图片 ${i + 1}" loading="lazy" decoding="async" referrerpolicy="no-referrer">${overlay}
      </a>`;
    }).join("")}</div>`;
  }

  function metricsHtml(p) {
    const items = [];
    if (p.replies) items.push(`<span class="metric">${metricSvg("reply")}${nf.format(p.replies)}</span>`);
    if (p.reposts) items.push(`<span class="metric">${metricSvg("repost")}${nf.format(p.reposts)}</span>`);
    if (p.likes) items.push(`<span class="metric">${metricSvg("like")}${nf.format(p.likes)}</span>`);
    if (p.bookmarks) items.push(`<span class="metric">${metricSvg("bookmark")}${nf.format(p.bookmarks)}</span>`);
    if (p.views) items.push(`<span class="metric ${p.views >= 1000 ? "hot" : ""}">${metricSvg("view")}${nf.format(p.views)}</span>`);
    return items.length ? `<div class="metrics">${items.join("")}</div>` : "";
  }

  function postHtml(p) {
    const d = dateParts(p.time, ptz(p));
    const u = p.author;
    const long = p.text.length > 360 || p.text.split("\n").length > 12;
    const clamped = long ? " is-clamped" : "";
    return `<article class="post${clamped}" data-id="${p.id}">
      <div class="post-top">
        <div class="post-who">
          <img class="mini-avatar" src="${u.avatar}" alt="${esc(u.name)}" loading="lazy" referrerpolicy="no-referrer">
          <a class="mini-name" href="${BASE}users/${u.key}.html">${esc(u.name)}</a>
          <span class="mini-handle">${esc(u.handle)}</span>
          <span class="mini-sep">·</span>
          <span class="timestamp" title="${esc(d.exact)}（UTC ${esc(new Date(p.time).toISOString().replace("T", " ").slice(0, 19))}）">${esc(d.full)}</span>
        </div>
        <a class="post-link" href="${p.url}" target="_blank" rel="noopener noreferrer">原帖 ↗</a>
      </div>
      <div class="post-text">${linkify(p.text)}</div>
      ${long ? `<button class="expand" type="button">展开全文</button>` : ""}
      ${mediaHtml(p)}
      ${metricsHtml(p)}
    </article>`;
  }

  function enableDragScroll(el) {
    let dragging = false;
    let startX = 0;
    let startLeft = 0;
    let moved = false;

    el.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.classList.add("dragging");
      if (e.pointerType === "mouse") e.preventDefault();
    });

    el.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 3) moved = true;
      el.scrollLeft = startLeft - dx;
    });

    const stop = () => {
      dragging = false;
      el.classList.remove("dragging");
    };

    el.addEventListener("pointerup", stop);
    el.addEventListener("pointercancel", stop);
    el.addEventListener("pointerleave", (e) => { if (dragging && e.buttons === 0) stop(); });
    el.addEventListener("click", (e) => {
      if (!moved) return;
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }, true);
    el.addEventListener("dragstart", (e) => e.preventDefault());
  }

  function bindCommon() {
    document.querySelectorAll(".chart-scroll").forEach(enableDragScroll);

    const toTop = document.querySelector(".to-top");
    if (toTop) {
      toTop.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    const drop = document.querySelector(".nav-drop");
    if (drop) {
      document.addEventListener("click", (e) => {
        if (drop.open && !drop.contains(e.target)) drop.open = false;
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") drop.open = false;
      });
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".expand");
      if (!btn) return;
      const card = btn.closest(".post");
      card.classList.remove("is-clamped");
      btn.remove();
    });

    document.addEventListener("keydown", (e) => {
      const search = $("#search");
      if (!search) return;
      if (e.key === "/" && document.activeElement !== search) {
        e.preventDefault();
        search.focus();
      }
    });
  }

  // ---------- home ----------
  function renderHome() {
    const latest = USERS
      .flatMap(u => ALL.filter(p => p.u === u.key).slice(0, 2))
      .sort((a, b) => b.time.localeCompare(a.time));
    const days = new Set(ALL.map(p => dateParts(p.time, ptz(p)).day)).size;
    const views = ALL.reduce((s, p) => s + (p.views || 0), 0);
    const likes = ALL.reduce((s, p) => s + (p.likes || 0), 0);

    $("#homeStats").innerHTML = [
      [USERS.length, "位作者"],
      [nf.format(ALL.length), "条帖子"],
      [days, "个发布日"],
      [nf.format(views), "次观看"],
      [nf.format(likes), "次喜欢"]
    ].map(([v, k]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join("");

    $("#userGrid").innerHTML = USERS.map(u => `
      <a class="user-card" href="users/${u.key}.html" style="--u:${u.color}">
        <div class="uc-top">
          <img src="${u.avatar}" alt="${esc(u.name)}头像" loading="lazy" referrerpolicy="no-referrer">
          <div class="uc-id"><b>${esc(u.name)}</b><span>${esc(u.handle)}</span></div>
          <span class="uc-arrow">→</span>
        </div>
        <p class="uc-bio">${esc(u.bio)}</p>
        <div class="uc-stats">
          <span><b>${nf.format(u.count)}</b> 帖</span>
          <span><b>${u.days}</b> 天</span>
          <span><b>${compact(u.views)}</b> 浏览</span>
        </div>
        <div class="uc-range">${esc(u.range)}</div>
      </a>`).join("");

    $("#latest").innerHTML = latest.map(postHtml).join("");

    const footCount = $("#footCount");
    const footDays = $("#footDays");
    if (footCount) footCount.textContent = nf.format(ALL.length);
    if (footDays) footDays.textContent = days;
  }

  // ---------- feed ----------
  function initFeed() {
    const basePosts = PAGE_USER ? ALL.filter(p => p.u === PAGE_USER) : ALL;
    const state = {
      q: "",
      day: "all",
      mediaOnly: false,
      sort: "new",
      limit: PAGE_SIZE,
      user: "all"
    };

    const scoped = () => state.user === "all" ? basePosts : basePosts.filter(p => p.u === state.user);

    function filtered() {
      const q = state.q.trim().toLowerCase();
      const arr = scoped().filter(p => {
        if (state.mediaOnly && !(p.media && p.media.length)) return false;
        if (state.day !== "all" && dateParts(p.time, ptz(p)).day !== state.day) return false;
        if (!q) return true;
        const hay = `${p.text} ${dateParts(p.time, ptz(p)).full} ${p.metrics || ""} ${p.author.name} ${p.author.handle}`;
        return hay.toLowerCase().includes(q);
      });
      if (state.sort === "old") arr.sort((a, b) => a.time.localeCompare(b.time));
      else if (state.sort === "views-desc") arr.sort((a, b) => (b.views || 0) - (a.views || 0) || b.time.localeCompare(a.time));
      else if (state.sort === "views-asc") arr.sort((a, b) => (a.views || 0) - (b.views || 0) || b.time.localeCompare(a.time));
      else arr.sort((a, b) => b.time.localeCompare(a.time));
      return arr;
    }

    function renderStats() {
      const items = scoped();
      const days = new Set(items.map(p => dateParts(p.time, ptz(p)).day)).size;
      const views = items.reduce((s, p) => s + (p.views || 0), 0);
      const likes = items.reduce((s, p) => s + (p.likes || 0), 0);
      const media = items.reduce((s, p) => s + (p.media ? p.media.length : 0), 0);
      $("#stats").innerHTML = [
        [nf.format(items.length), "条帖子"],
        [days, "个发布日"],
        [nf.format(views), "次观看"],
        [nf.format(likes), "次喜欢"],
        [nf.format(media), "张图片"]
      ].map(([v, k]) => `<div class="stat"><b>${v}</b><span>${k}</span></div>`).join("");
    }

    function renderDaySelect() {
      const counts = new Map();
      for (const p of scoped()) {
        const day = dateParts(p.time, ptz(p)).day;
        counts.set(day, (counts.get(day) || 0) + 1);
      }
      const days = [...counts.keys()].sort();
      if (state.day !== "all" && !counts.has(state.day)) state.day = "all";
      $("#daySelect").innerHTML = `<option value="all">全部日期（${nf.format(scoped().length)}）</option>` +
        days.map(day => {
          const label = dayLabelFmt.format(new Date(`${day}T12:00:00Z`));
          return `<option value="${day}">${esc(label)}（${counts.get(day)}）</option>`;
        }).join("");
      $("#daySelect").value = state.day;
    }

    function renderChart() {
      const counts = new Map();
      for (const p of scoped()) {
        const day = dateParts(p.time, ptz(p)).day;
        counts.set(day, (counts.get(day) || 0) + 1);
      }
      const present = [...counts.keys()].sort();
      const days = [];
      if (present.length) {
        const end = new Date(`${present[present.length - 1]}T00:00:00Z`);
        for (let d = new Date(`${present[0]}T00:00:00Z`); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
          days.push(d.toISOString().slice(0, 10));
        }
      }
      const max = Math.max(...counts.values(), 1);
      $("#chart").innerHTML = days.map(day => {
        const n = counts.get(day) || 0;
        const h = n === 0 ? 0 : Math.max(6, Math.round(n / max * 96));
        return `<div class="bar-col" title="${day} · ${n} 条">
          <span class="bar-count">${n}</span>
          <div class="bar${n === 0 ? " zero" : ""}" style="--h:${h}px"></div>
          <span class="bar-label">${day.slice(5).replace("-", "/")}</span>
        </div>`;
      }).join("");
      const emptyDays = days.filter(day => !counts.get(day)).length;
      $("#chartNote").textContent = `${days.length} 天${emptyDays ? `（含 ${emptyDays} 天无发帖）` : ""} · 峰值 ${nf.format(max)} 条/天 · 按住左键拖动`;
      const scroll = $("#chart").parentElement;
      requestAnimationFrame(() => { scroll.scrollLeft = scroll.scrollWidth; });
    }

    function renderViewsChart() {
      const totals = new Map();
      for (const p of scoped()) {
        const day = dateParts(p.time, ptz(p)).day;
        totals.set(day, (totals.get(day) || 0) + (p.views || 0));
      }
      const present = [...totals.keys()].sort();
      const days = [];
      if (present.length) {
        const end = new Date(`${present[present.length - 1]}T00:00:00Z`);
        for (let d = new Date(`${present[0]}T00:00:00Z`); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
          days.push(d.toISOString().slice(0, 10));
        }
      }
      const max = Math.max(...totals.values(), 1);
      const logMax = Math.log10(max + 1);
      $("#viewsChart").innerHTML = days.map(day => {
        const n = totals.get(day) || 0;
        const h = n === 0 ? 0 : Math.max(6, Math.round(Math.log10(n + 1) / logMax * 96));
        return `<div class="bar-col" title="${day} · ${nf.format(n)} 次浏览">
          <span class="bar-count">${compact(n)}</span>
          <div class="bar${n === 0 ? " zero" : ""}" style="--h:${h}px"></div>
          <span class="bar-label">${day.slice(5).replace("-", "/")}</span>
        </div>`;
      }).join("");
      const emptyDays = days.filter(day => !totals.get(day)).length;
      $("#viewsChartNote").textContent = `${days.length} 天${emptyDays ? `（含 ${emptyDays} 天无发帖）` : ""} · 峰值 ${nf.format(max)} 次/天 · 对数刻度 · 按住左键拖动`;
      const scroll = $("#viewsChart").parentElement;
      requestAnimationFrame(() => { scroll.scrollLeft = scroll.scrollWidth; });
    }

    function render() {
      const all = filtered();
      const arr = all.slice(0, state.limit);
      const timeline = $("#timeline");
      const loadMore = $("#loadMore");

      if (!all.length) {
        timeline.innerHTML = `<div class="empty">没有匹配的帖子。换个关键词或清除筛选试试。</div>`;
        loadMore.hidden = true;
        return;
      }

      loadMore.hidden = arr.length >= all.length;
      loadMore.textContent = `加载更多（已显示 ${arr.length} / ${all.length}）`;

      if (state.sort === "views-desc" || state.sort === "views-asc") {
        const label = state.sort === "views-asc" ? "浏览量：低 → 高" : "浏览量：高 → 低";
        timeline.innerHTML = `<div class="day-heading"><h2>${label}</h2><span>显示 ${arr.length} / ${all.length} 条</span></div>` +
          arr.map(postHtml).join("");
        return;
      }

      const groups = new Map();
      for (const p of arr) {
        const day = dateParts(p.time, ptz(p)).day;
        if (!groups.has(day)) groups.set(day, []);
        groups.get(day).push(p);
      }
      const dayTotals = new Map();
      for (const p of all) {
        const day = dateParts(p.time, ptz(p)).day;
        dayTotals.set(day, (dayTotals.get(day) || 0) + 1);
      }
      const ordered = [...groups.entries()].sort((a, b) => state.sort === "old" ? a[0].localeCompare(b[0]) : b[0].localeCompare(a[0]));
      timeline.innerHTML = ordered.map(([day, items]) => {
        const label = dayLabelFmt.format(new Date(`${day}T12:00:00Z`));
        return `<section class="day-group" id="day-${day}">
          <div class="day-heading"><h2>${esc(label)}</h2><span>${dayTotals.get(day) || items.length} 条</span></div>
          ${items.map(postHtml).join("")}
        </section>`;
      }).join("");
    }

    function renderChips() {
      const box = $("#userChips");
      if (!box) return;
      box.innerHTML = `<button class="chip active" type="button" data-user="all">全部 <b>${nf.format(basePosts.length)}</b></button>` +
        USERS.map(u => `<button class="chip" type="button" data-user="${u.key}">
          <img src="${u.avatar}" alt="" loading="lazy" referrerpolicy="no-referrer">
          ${esc(u.name)} <b>${nf.format(u.count)}</b>
        </button>`).join("");
      box.addEventListener("click", (e) => {
        const btn = e.target.closest(".chip");
        if (!btn) return;
        state.user = btn.dataset.user;
        state.day = "all";
        state.limit = PAGE_SIZE;
        box.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === btn));
        renderStats();
        renderDaySelect();
        renderChart();
        renderViewsChart();
        render();
      });
    }

    function renderAll() {
      renderStats();
      renderDaySelect();
      renderChart();
      renderViewsChart();
      render();
    }

    renderChips();
    renderAll();

    $("#search").addEventListener("input", (e) => { state.q = e.target.value; state.limit = PAGE_SIZE; render(); });
    $("#daySelect").addEventListener("change", (e) => { state.day = e.target.value; state.limit = PAGE_SIZE; render(); });
    $("#mediaOnly").addEventListener("change", (e) => { state.mediaOnly = e.target.checked; state.limit = PAGE_SIZE; render(); });
    $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; state.limit = PAGE_SIZE; render(); });
    $("#loadMore").addEventListener("click", () => { state.limit += PAGE_SIZE; render(); });
    $("#exportBtn").addEventListener("click", () => {
      const arr = filtered();
      const blob = new Blob([JSON.stringify(arr, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${PAGE_USER || "all"}_x_archive.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    });
  }

  bindCommon();
  if (document.getElementById("homeStats")) renderHome();
  if (document.getElementById("timeline")) initFeed();
})();
