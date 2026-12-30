/* =========================================================
   零源机构 · 纸页与苔色 × 克制的液态玻璃
   站点公共脚本（首页 / 时间轴 / 成员 / 相册 共用）
   数据来自各端原始文件，未改动内容。
   ========================================================= */
(function () {
  'use strict';

  const ROOT = document.body.dataset.root || '';
  const page = document.body.dataset.page || 'home';
  const root = document.documentElement;
  const DATA = window.PAPER_DATA || { news: [], notices: [] };

  /* ---------- 原版 public.js 同款的“根路径自动修正” ----------
     从本脚本自身位置推算站点根目录，把页面里的站内跳转统一校正为
     相对当前页面的正确上级路径。无论部署在 GitHub Pages 根目录、
     项目子路径，还是本地直接打开 file://，目录跳转都能正常打开。 */
  const PAPER_SCRIPT = document.currentScript || Array.from(document.scripts).find(s => /\/js\/paper\.js(?:\?|$)/.test(s.src || ''));
  let SITE_ROOT = null;
  try {
    SITE_ROOT = PAPER_SCRIPT && PAPER_SCRIPT.src ? new URL('../', PAPER_SCRIPT.src) : new URL('./', document.baseURI);
  } catch (e) { SITE_ROOT = null; }
  function fixInternalLinks(scope) {
    if (!SITE_ROOT) return;
    const rootPath = SITE_ROOT.pathname;
    const pageDir = location.pathname.replace(/[^/]*$/, '');
    const depth = pageDir.indexOf(rootPath) === 0
      ? pageDir.slice(rootPath.length).split('/').filter(Boolean).length
      : 0;
    const prefix = '../'.repeat(depth);
    (scope || document).querySelectorAll('a[href]').forEach(a => {
      const raw = a.getAttribute('href');
      if (!raw || /^(#|https?:|mailto:|tel:|javascript:|data:|\/\/)/i.test(raw)) return;
      let abs;
      try { abs = new URL(raw, document.baseURI); } catch (e) { return; }
      if (abs.origin !== location.origin) return;
      if (abs.pathname.indexOf(rootPath) !== 0) return;
      const rel = abs.pathname.slice(rootPath.length);
      a.setAttribute('href', prefix + rel + abs.search + abs.hash);
    });
  }

  const P = {
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrowUp: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chat: '<path d="M20 11.5a7.5 7.5 0 0 1-11 6.6L4 20l1.7-4.4A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    home: '<path d="M4 11.5 12 4l8 7.5"/><path d="M6.5 10v9.5h11V10"/><path d="M10 19.5v-5h4v5"/>',
    timeline: '<path d="M7 4v16"/><circle cx="7" cy="8" r="2"/><circle cx="7" cy="16" r="2"/><path d="M12 8h8M12 16h5"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.5-3.2 2.8-5 5.5-5s5 1.8 5.5 5"/><path d="M16 5.4a3 3 0 0 1 0 5.4M17.5 14.8c1.8.5 2.8 2 3 4.2"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.5"/><path d="m20 15-4.2-4.2L7 19.5"/>',
    flip: '<path d="M20 11a8 8 0 0 0-14.3-4.3L4 8.5M4 4v4.5h4.5"/><path d="M4 13a8 8 0 0 0 14.3 4.3L20 15.5M20 20v-4.5h-4.5"/>',
    archive: '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v9.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V9"/><path d="M9.5 13h5"/>',
    zoom: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5M8 10.5h5M10.5 8v5"/>',
    chevronLeft: '<path d="m14.5 5-7 7 7 7"/>',
    chevronRight: '<path d="m9.5 5 7 7-7 7"/>',
    send: '<path d="M20.5 3.5 3.5 10.8l6.7 2.6 2.6 6.7 7.7-16.6Z"/><path d="m10.2 13.4 5-5"/>'
  };
  function icon(name, cls) {
    return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
  }

  const MEMBERS = {
    '辙嗬': { role: '「技术锚点」', code: 'ZERO‑SOURCE｜联合创始人', img: ROOT + 'paper-assets/img/zehe.jpg', email: '有个简单的问题~', phone: '+86 什么是爱情~', desc: '我的世界迷；给我一个蓝图我将给你建造整个世界！' },
    '盒盒': { role: '「策划锚点」', code: 'ZERO‑SOURCE｜联合创始人', img: ROOT + 'paper-assets/img/hehe.jpg', email: '它是否是一种味道~', phone: '+86 还是引力~', desc: 'ZERO官方品牌负责人，你看到的文章大部分都是我写的。官方王牌驾驶员，拥有绝对的驾驶技术；' },
    '丽丽': { role: '「运营锚点」', code: 'ZERO‑SOURCE｜联合创始人', img: ROOT + 'paper-assets/img/lili.jpg', email: '从我初恋那天起~', phone: '+86 先是甜蜜~', desc: 'ZERO官方行动派，我推砂狼白子，所以我要写砂狼白子;' },
    '铃音': { role: '「设计节点」', code: 'ZERO‑SOURCE｜设计负责人', img: ROOT + 'paper-assets/img/ech0.jpg', email: '然后紧接就会有~', phone: '+86 风雨~', desc: 'ZERO‑SOURCE后端技术师，主要负责ZERO‑SOURCE AI的维护与运行。擅长网络操作计算机检测。' },
    '狂飙': { role: '「安全节点」', code: 'ZERO‑SOURCE｜安全负责人', img: ROOT + 'paper-assets/img/sur1.jpg', email: '爱就像~', phone: '+86 蓝天白云~', desc: '你说，叮咚鸡做梦会梦到哈基米被大狗嚼吗？' }
  };

  const PAGES = [
    { key: 'home', label: '首页', href: 'index.html', num: '01', en: 'HOME', icon: 'home' },
    { key: 'timeline', label: '时间轴', href: 'body/sjz.html', num: '02', en: 'TIMELINE', icon: 'timeline' },
    { key: 'members', label: '成员', href: 'body/cyjs.html', num: '03', en: 'MEMBERS', icon: 'users' },
    { key: 'album', label: '相册', href: 'body/qxc.html', num: '04', en: 'ALBUM', icon: 'image' }
  ];
  const pageHref = p => ROOT + p.href;

  const BIRTHDAY_PAGES = {
    '1-10': 'sr/liu/liu.html',
    '5-10': 'sr/li/li.html',
    '6-10': 'sr/hehe/hehe.html',
    '6-15': 'sr/goto/goto.html',
    '5-9': 'sr/hui/hui.html'
  };

  /* ---------------- 运行时 ---------------- */
  const START = new Date('2025-11-16T00:00:00+08:00').getTime();
  window.ZeroSourceRuntime = {
    startTime: START,
    siteStartTime: '2025-11-16 00:00:00',
    changelogStart: '2025-11-16',
    getUsage: function (from) {
      const base = from === undefined ? START : new Date(from).getTime();
      const diff = Math.max(0, Date.now() - base);
      return {
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000)
      };
    }
  };
  function pad(n) { return String(n).padStart(2, '0'); }
  function updateRuntime() {
    const diff = Math.max(0, Date.now() - START);
    const days = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.querySelectorAll('[data-days]').forEach(el => { el.textContent = days; });
    document.querySelectorAll('[data-runtime]').forEach(el => { el.textContent = '已运行 ' + days + ' 天 ' + pad(h) + ':' + pad(m) + ':' + pad(s); });
  }
  function esc(s) {
    const d = document.createElement('div');
    d.textContent = s == null ? '' : String(s);
    return d.innerHTML;
  }
  const fmtDate = d => String(d || '').replace(/-/g, '.');

  /* ---------------- 顶栏 / 页脚 ---------------- */
  function brandHTML() {
    return '<a class="brand" href="' + pageHref(PAGES[0]) + '" aria-label="零源机构 首页">' +
      '<span class="brand-seal" aria-hidden="true">源</span>' +
      '<span class="brand-text"><span class="brand-cn">零源机构</span><span class="brand-en">ZERO-SOURCE</span></span>' +
      '</a>';
  }
  function injectChrome() {
    const nav = PAGES.map(p => '<li class="' + (p.key === page ? 'active' : '') + '"><a href="' + pageHref(p) + '"' + (p.key === page ? ' aria-current="page"' : '') + '>' + p.label + '</a></li>').join('');
    const tabs = PAGES.map(p => '<a class="tab' + (p.key === page ? ' active' : '') + '" href="' + pageHref(p) + '"' + (p.key === page ? ' aria-current="page"' : '') + '>' + icon(p.icon) + '<span>' + p.label + '</span></a>').join('');
    const headerHTML =
      '<a class="skip-link" href="#main">跳到主要内容</a>' +
      '<header class="site-header" id="siteHeader">' +
        '<div class="header-inner">' + brandHTML() +
          '<nav class="main-nav" aria-label="主导航"><ul>' + nav + '</ul></nav>' +
          '<div class="header-tools">' +
            '<button class="icon-btn" type="button" data-feedback aria-label="问题反馈" title="问题反馈">' + icon('chat') + '</button>' +
          '</div>' +
          '<button class="icon-btn menu-btn" type="button" data-menu aria-label="打开菜单" aria-expanded="false">' + icon('menu') + '</button>' +
        '</div>' +
      '</header>';
    const footerHTML =
      '<footer class="site-footer">' +
        '<div class="container">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' + brandHTML() +
              '<p>五个人的线上家园。<br>记录相聚、远行，也记录每一次网站更新。</p>' +
            '</div>' +
            '<div class="footer-col"><h4>Index · 导航</h4><nav class="footer-links" aria-label="页脚导航">' +
              PAGES.map(p => '<a href="' + pageHref(p) + '">' + p.label + '</a>').join('') +
            '</nav></div>' +
            '<div class="footer-col"><h4>Colophon · 站点</h4>' +
              '<div class="footer-links">' +
                '<a href="' + ROOT + 'foot/yszc.html">隐私政策</a>' +
                '<a href="' + ROOT + 'foot/sytk.html">使用条款</a>' +
                '<a href="' + ROOT + 'foot/wzdt.html">网站地图</a>' +
                '<a href="' + ROOT + 'foot/gxrz.html">更新日志</a>' +
              '</div>' +
              '<div class="footer-meta" style="margin-top:22px"><span><strong data-runtime>已运行</strong></span></div>' +
            '</div>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span class="mark" id="secretClick" role="button" tabindex="0" title="连续点击 5 次有惊喜哦~">© 2025 零源机构ZERØ‑SOURCE</span>' +
            '<span>你所热爱的，就是你的生活。</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<nav class="mobile-tabbar" aria-label="底部导航">' + tabs + '</nav>' +
      '<button class="icon-btn to-top" id="toTop" type="button" aria-label="回到顶部" title="回到顶部">' + icon('arrowUp') + '</button>' +
      '<div class="toast" id="toast" role="status" aria-live="polite"></div>';
    document.body.insertAdjacentHTML('afterbegin', headerHTML);
    document.body.insertAdjacentHTML('beforeend', footerHTML);
    if (document.body.dataset.solidHeader === 'true') document.getElementById('siteHeader').classList.add('solid');
  }

  /* ---------------- 浮层 ---------------- */
  let lastFocus = null;
  let toastTimer = null;
  const overlay = { dialogOpen: false, drawerOpen: false };
  function ensureOverlay() {
    if (document.getElementById('scrim')) return;
    document.body.insertAdjacentHTML('beforeend',
      '<div class="scrim" id="scrim"></div>' +
      '<div class="dialog-layer" id="dialogLayer" aria-hidden="true"><div class="dialog" role="dialog" aria-modal="true" id="dialogBox"></div></div>' +
      '<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-hidden="true"></aside>');
    document.getElementById('scrim').addEventListener('click', closeAllOverlays);
    document.getElementById('dialogLayer').addEventListener('click', function (e) { if (e.target === this) closeDialog(); });
  }
  function lockScroll() { root.classList.add('modal-open'); }
  function unlockScroll() {
    const lb = document.getElementById('lightbox');
    if (!overlay.dialogOpen && !overlay.drawerOpen && !(lb && lb.classList.contains('open'))) root.classList.remove('modal-open');
  }
  function showToast(text) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
  }
  function openDialog(html, opts) {
    ensureOverlay();
    const box = document.getElementById('dialogBox');
    const layer = document.getElementById('dialogLayer');
    box.className = 'dialog ' + ((opts && opts.cls) || '');
    box.innerHTML = html;
    layer.classList.add('open');
    layer.setAttribute('aria-hidden', 'false');
    document.getElementById('scrim').classList.add('open');
    overlay.dialogOpen = true;
    lockScroll();
    lastFocus = document.activeElement;
    const focusEl = box.querySelector('.dialog-close, button, [href], textarea');
    if (focusEl) setTimeout(() => focusEl.focus({ preventScroll: true }), 60);
    box.scrollTop = 0;
  }
  function closeDialog() {
    const layer = document.getElementById('dialogLayer');
    if (!layer) return;
    layer.classList.remove('open');
    layer.setAttribute('aria-hidden', 'true');
    overlay.dialogOpen = false;
    if (!overlay.drawerOpen) document.getElementById('scrim').classList.remove('open');
    unlockScroll();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function drawerHTML(kind, data) {
    const closeBtn = '<button class="icon-btn drawer-close" type="button" data-close-drawer aria-label="关闭">' + icon('close') + '</button>';
    if (kind === 'menu') {
      return '<div class="drawer-head"><div class="overline"><span>MENU</span></div><h2>零源手帖</h2>' + closeBtn + '</div>' +
        '<div class="drawer-body">' +
          '<nav class="menu-nav" aria-label="移动端导航">' + PAGES.map(p => '<a href="' + pageHref(p) + '" class="' + (p.key === page ? 'active' : '') + '"><span>' + p.label + '</span><small>' + p.num + ' / ' + p.en + '</small></a>').join('') + '</nav>' +
          '<p class="menu-note">你所热爱的，<br>就是你的生活。</p>' +
          '<div class="menu-actions"><button class="btn btn-soft btn-sm" type="button" data-feedback>' + icon('chat') + '<span>问题反馈</span></button><button class="btn btn-ghost btn-sm" type="button" data-menu-top>' + icon('arrowUp') + '<span>回到顶部</span></button></div>' +
          '<div class="menu-meta"><span data-runtime>已运行</span><br>ZERO-SOURCE · EST. 2025 · 西安</div>' +
        '</div>';
    }
    if (kind === 'history') {
      const items = DATA.notices.map((n, i) => {
        return '<div class="history-item" role="button" tabindex="0" data-notice-index="' + i + '"><div class="h-top"><span class="h-date">' + esc(fmtDate(n.date)) + '</span><span class="tag tag--plain">' + esc(n.tag) + '</span></div><h3>' + esc(n.title) + '</h3><p>' + esc(n.desc) + '</p>' + icon('arrowUpRight') + '</div>';
      }).join('');
      return '<div class="drawer-head"><div class="overline"><span>HISTORY</span><span class="rule"></span></div><h2>历史公告</h2>' + closeBtn + '</div>' +
        '<div class="drawer-body">' + items + '</div>';
    }
    const n = DATA.notices[data] || {};
    return '<div class="drawer-head"><div class="overline"><span>NOTICE</span><span class="rule"></span></div><h2>站点公告</h2>' + closeBtn + '</div>' +
      '<div class="drawer-body"><button class="drawer-back" type="button" data-history-back>' + icon('arrowRight') + ' 全部历史公告</button>' +
        '<div class="drawer-detail"><div class="d-meta"><span class="tag tag--plain">' + esc(n.tag) + '</span><span class="d-date">' + esc(fmtDate(n.date)) + '</span></div><h3>' + esc(n.title) + '</h3><p class="d-text">' + esc(n.content) + '</p>' +
        '<p class="drawer-note">— 零源机构 · 站点维护组</p></div></div>';
  }
  function openDrawer(kind, data) {
    ensureOverlay();
    const drawer = document.getElementById('drawer');
    lastFocus = document.activeElement;
    drawer.className = 'drawer' + (kind === 'menu' ? ' menu-drawer' : '');
    drawer.innerHTML = drawerHTML(kind, data);
    fixInternalLinks(drawer);
    document.getElementById('scrim').classList.add('open');
    overlay.drawerOpen = true;
    requestAnimationFrame(() => drawer.classList.add('open'));
    drawer.setAttribute('aria-hidden', 'false');
    lockScroll();
    if (kind === 'menu') {
      const mb = document.querySelector('[data-menu]');
      if (mb) mb.setAttribute('aria-expanded', 'true');
    }
    setTimeout(() => { const f = drawer.querySelector('.drawer-close'); if (f) f.focus({ preventScroll: true }); }, 80);
  }
  function closeDrawer() {
    const drawer = document.getElementById('drawer');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.drawerOpen = false;
    if (!overlay.dialogOpen) document.getElementById('scrim').classList.remove('open');
    unlockScroll();
    const mb = document.querySelector('[data-menu]');
    if (mb) mb.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function closeAllOverlays() {
    if (overlay.dialogOpen) closeDialog();
    if (overlay.drawerOpen) closeDrawer();
  }

  /* ---------------- 首页动态 / 公告 ---------------- */
  function newsImage(item) {
    if (!item || !item.img || !/\.(jpe?g|png|gif|webp|svg)$/i.test(item.img)) return '';
    return ROOT + 'paper-assets/' + item.img;
  }
  function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    grid.innerHTML = DATA.news.map((item, i) => {
      const src = newsImage(item);
      const media = src
        ? '<div class="news-media"><span class="tag">' + esc(item.tag) + '</span><img src="' + esc(src) + '" alt="' + esc(item.title) + '" loading="' + (i === 0 ? 'eager' : 'lazy') + '"></div>'
        : '<div class="news-media is-empty"><span class="tag">' + esc(item.tag) + '</span></div>';
      return '<article class="news-card' + (i === 0 ? ' news-card--lead' : '') + ' reveal" data-news-index="' + i + '" role="button" tabindex="0" aria-label="阅读动态：' + esc(item.title) + '">' +
        media +
        '<div class="news-body"><span class="news-date">' + esc(fmtDate(item.date)) + '</span>' +
        '<h3 class="news-title">' + esc(item.title) + '</h3><p class="news-desc">' + esc(item.desc) + '</p>' +
        '<span class="news-more">阅读全文' + icon('arrowRight') + '</span></div></article>';
    }).join('');
    grid.querySelectorAll('.news-media img').forEach(img => {
      img.addEventListener('error', () => { const m = img.closest('.news-media'); if (m) m.classList.add('is-empty'); img.remove(); });
    });
    initReveal(grid);
  }
  function renderNotices() {
    const list = document.getElementById('noticeList');
    if (!list) return;
    const shown = DATA.notices.slice(0, 3);
    list.innerHTML = shown.map((n, i) => {
      return '<div class="notice-row reveal" data-notice-index="' + i + '" role="button" tabindex="0" aria-label="查看公告：' + esc(n.title) + '">' +
        '<span class="notice-when">' + esc(fmtDate(n.date)) + '</span>' +
        '<div class="notice-main"><span class="tag tag--sage tag--plain">' + esc(n.tag) + '</span>' +
        '<h3 class="notice-title">' + esc(n.title) + '</h3><p class="notice-desc">' + esc(n.desc) + '</p></div>' +
        '<span class="row-arrow" aria-hidden="true">' + icon('arrowUpRight') + '</span></div>';
    }).join('');
    initReveal(list);
  }
  function openNews(index) {
    const d = DATA.news[index];
    if (!d) return;
    const src = newsImage(d);
    const cover = src ? '<div class="dialog-cover"><img src="' + esc(src) + '" alt="' + esc(d.title) + '" onerror="this.closest(\'.dialog-cover\').remove()"></div>' : '';
    openDialog(
      cover +
      '<div class="dialog-body"><div class="d-meta"><span class="tag">' + esc(d.tag) + '</span><span class="d-date">' + esc(fmtDate(d.date)) + '</span></div>' +
      '<h2>' + esc(d.title) + '</h2><p class="d-text">' + esc(d.content) + '</p>' +
      '<div class="d-actions"><button class="btn btn-primary btn-sm" type="button" data-close-dialog>关闭' + icon('arrowRight') + '</button></div></div>',
      { cls: 'dialog-news' }
    );
  }
  function openMember(name) {
    const m = MEMBERS[name];
    if (!m) return;
    openDialog(
      '<button class="dialog-close" type="button" data-close-dialog aria-label="关闭">' + icon('close') + '</button>' +
      '<div class="m-avatar"><img src="' + m.img + '" alt="' + name + '"></div>' +
      '<h2>' + name + '</h2><div class="dm-role">' + m.role + '</div><div class="dm-code">' + m.code + '</div>' +
      '<div class="dm-divider"></div><p class="dm-desc">' + esc(m.desc) + '</p>' +
      '<div class="dm-extra"><span>邮箱 · ' + esc(m.email) + '</span><span>电话 · ' + esc(m.phone) + '</span></div>' +
      '<div class="dm-foot">ZERO-SOURCE · EST. 2025</div>',
      { cls: 'dialog-member' }
    );
  }

  /* ---------------- 时间轴 ---------------- */
  function initTimeline() {
    const links = Array.from(document.querySelectorAll('.tl-index a[data-era-link]'));
    const eras = links.map(a => document.getElementById(a.dataset.eraLink)).filter(Boolean);
    const bar = document.getElementById('tlBar');
    if (!eras.length) return;
    function update() {
      const y = window.scrollY || window.pageYOffset;
      let current = eras[0].id;
      for (const era of eras) {
        const top = era.getBoundingClientRect().top + y;
        if (top - 170 <= y) current = era.id;
      }
      links.forEach(a => a.classList.toggle('active', a.dataset.eraLink === current));
      if (bar) {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        bar.style.width = Math.min(100, Math.max(0, (y / max) * 100)) + '%';
      }
    }
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------------- 成员 ---------------- */
  function initMembers() {
    const isMobile = () => window.matchMedia('(max-width: 760px)').matches;
    document.querySelectorAll('.member-card').forEach(card => {
      function activate() {
        if (isMobile()) { openMember(card.dataset.member); return; }
        const was = card.classList.contains('flipped');
        document.querySelectorAll('.member-card.flipped').forEach(c => c.classList.remove('flipped'));
        if (!was) card.classList.add('flipped');
      }
      card.addEventListener('click', activate);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); activate(); }
        if (e.key === 'Escape') card.classList.remove('flipped');
      });
    });
  }

  /* ---------------- 相册（保留原始 118 个碎片编号与 15/批 的节奏） ---------------- */
  function initAlbum() {
    const wall = document.getElementById('albumWall');
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    const loading = document.getElementById('albumLoading');
    const lb = document.getElementById('lightbox');
    if (!wall || !lb) return;
    const MAX_IMAGE = 118;
    const PAGE_SIZE = 15;
    const IMG_PATH = ROOT + 'paper-assets/images/zerozhandui/照片 ';
    let loaded = 0;
    const tiles = [];
    let current = -1;

    function tileImage(index) {
      const num = MAX_IMAGE - index;
      return IMG_PATH + '(' + num + ').jpeg';
    }
    function loadBatch() {
      if (loadMoreBtn) loadMoreBtn.disabled = true;
      if (loading) loading.style.display = 'block';
      setTimeout(() => {
        const end = Math.min(loaded + PAGE_SIZE, MAX_IMAGE);
        const frag = document.createDocumentFragment();
        for (let i = loaded; i < end; i++) {
          const num = MAX_IMAGE - i;
          const tile = document.createElement('button');
          tile.type = 'button';
          tile.className = 'album-tile reveal';
          tile.dataset.index = String(i);
          tile.setAttribute('aria-label', '查看记忆碎片 #' + num);
          tile.innerHTML =
            '<span class="album-frame"><img src="' + tileImage(i) + '" alt="记忆碎片 #' + num + '" loading="lazy">' +
            '<span class="empty"><span class="num">#' + num + '</span><small>待归档</small></span></span>' +
            '<span class="album-cap"><strong>碎片 #' + num + '</strong><span class="idx">' + (i + 1) + ' / ' + MAX_IMAGE + '</span></span>';
          const img = tile.querySelector('img');
          img.addEventListener('load', () => tile.classList.add('has-img'));
          img.addEventListener('error', () => { /* 保留安静的待归档占位，不清理任何数据 */ });
          tile.addEventListener('click', () => openLB(i));
          tiles.push(tile);
          frag.appendChild(tile);
        }
        wall.appendChild(frag);
        loaded = end;
        if (loadMoreBtn) loadMoreBtn.disabled = false;
        if (loading) loading.style.display = 'none';
        if (loaded >= MAX_IMAGE && loadMoreBtn) loadMoreBtn.style.display = 'none';
        initReveal(wall);
      }, 260);
    }

    const lbImg = lb.querySelector('img');
    const lbTitle = lb.querySelector('figcaption strong');
    const lbMeta = lb.querySelector('figcaption span');
    const lbCount = lb.querySelector('[data-lb-count]');
    function renderLB() {
      if (current < 0) return;
      const num = MAX_IMAGE - current;
      lb.classList.remove('has-img');
      lbImg.onload = () => lb.classList.add('has-img');
      lbImg.onerror = () => lb.classList.remove('has-img');
      lbImg.src = tileImage(current);
      lbImg.alt = '记忆碎片 #' + num;
      lbTitle.textContent = '记忆碎片 #' + num;
      lbMeta.textContent = (current + 1) + ' / ' + MAX_IMAGE + ' · 相册内容仍在整理中';
      lbCount.textContent = pad(current + 1) + ' / ' + pad(loaded);
    }
    function openLB(index) {
      current = index;
      renderLB();
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
      lockScroll();
      setTimeout(() => lb.querySelector('[data-lb-close]').focus({ preventScroll: true }), 60);
    }
    function closeLB() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      unlockScroll();
    }
    function step(d) {
      if (!tiles.length) return;
      const max = loaded;
      current = (current + d + max) % max;
      renderLB();
    }
    if (loadMoreBtn) loadMoreBtn.addEventListener('click', loadBatch);
    lb.querySelector('[data-lb-close]').addEventListener('click', closeLB);
    lb.querySelector('[data-lb-prev]').addEventListener('click', () => step(-1));
    lb.querySelector('[data-lb-next]').addEventListener('click', () => step(1));
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    loadBatch();
  }

  /* ---------------- 秘密彩蛋：连续点击页脚版权 5 次 ---------------- */
  function initSecret() {
    const node = document.getElementById('secretClick');
    if (!node) return;
    let count = 0, timer = null;
    node.addEventListener('click', () => {
      count++;
      clearTimeout(timer);
      timer = setTimeout(() => { count = 0; }, 3000);
      if (count >= 5) {
        count = 0;
        clearTimeout(timer);
        const now = new Date();
        const key = (now.getMonth() + 1) + '-' + now.getDate();
        const target = BIRTHDAY_PAGES[key];
        if (target) window.open(ROOT + target, '_blank');
        else showToast('最近没人过生日哦~ 下次再来试试吧！');
      }
    });
    node.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); node.click(); } });
  }

  function openFeedbackWidget() {
    const fab = document.querySelector('.fw-widget-btn');
    if (fab) fab.click();
    else showToast('反馈组件已加载，请稍后再试。');
  }
  window.MODFeedback = { open: openFeedbackWidget };

  /* ---------------- 事件委托 ---------------- */
  function bindDelegates() {
    document.addEventListener('click', function (e) {
      const t = e.target;
      if (!(t instanceof Element)) return;
      const feedback = t.closest('[data-feedback]');
      if (feedback) { e.preventDefault(); openFeedbackWidget(); return; }
      const menu = t.closest('[data-menu]');
      if (menu) { openDrawer('menu'); return; }
      const closeD = t.closest('[data-close-drawer]');
      if (closeD) { closeDrawer(); return; }
      if (t.closest('[data-close-dialog]')) { closeDialog(); return; }
      const menuTop = t.closest('[data-menu-top]');
      if (menuTop) { closeDrawer(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
      const histBack = t.closest('[data-history-back]');
      if (histBack) { openDrawer('history'); return; }
      const noticeItem = t.closest('[data-notice-index]');
      if (noticeItem) {
        const idx = Number(noticeItem.dataset.noticeIndex);
        if (noticeItem.closest('.history-item')) openDrawer('notice', idx);
        else openDrawer('notice', idx);
        return;
      }
      const history = t.closest('[data-history]');
      if (history) { openDrawer('history'); return; }
      const news = t.closest('[data-news-index]');
      if (news) { openNews(Number(news.dataset.newsIndex)); return; }
      const cont = t.closest('[data-continue]');
      if (cont) { showToast('下一章，正在书写。'); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (!(e.target instanceof Element)) return;
      const item = e.target.closest('[role="button"]');
      if (!item || item === e.target && item.classList.contains('member-card')) return;
      if (item.tagName === 'BUTTON' || item.tagName === 'A') return;
      if (item !== e.target) return;
      e.preventDefault();
      item.click();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      const lb = document.getElementById('lightbox');
      if (lb && lb.classList.contains('open')) return;
      closeAllOverlays();
    });
  }

  /* ---------------- 滚动 / 揭示 ---------------- */
  function initScroll() {
    const header = document.getElementById('siteHeader');
    const solid = document.body.dataset.solidHeader === 'true';
    function onScroll() {
      if (header) header.classList.toggle('scrolled', window.scrollY > 28 || solid);
      const topBtn = document.getElementById('toTop');
      if (topBtn) topBtn.classList.toggle('show', window.scrollY > 520);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const toTop = document.getElementById('toTop');
    if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }
  function initReveal(scope) {
    const els = Array.from((scope || document).querySelectorAll('.reveal:not(.in)'));
    if (!els.length) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      els.forEach(el => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    els.forEach(el => io.observe(el));
  }
  function initStatsCount() {
    const grid = document.querySelector('.stats-grid');
    if (!grid) return;
    const nums = grid.querySelectorAll('.stat-value [data-target]');
    nums.forEach(el => {
      const target = parseInt(el.dataset.target, 10) || 0;
      const start = performance.now();
      function tick(now) {
        const p = Math.min(1, (now - start) / 1200);
        el.textContent = String(Math.floor(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  /* ---------------- 启动 ---------------- */
  injectChrome();
  fixInternalLinks(document);
  ensureOverlay();
  bindDelegates();
  initScroll();
  if (page === 'home') {
    renderNews();
    renderNotices();
    initStatsCount();
  }
  initReveal();
  initSecret();
  updateRuntime();
  setInterval(updateRuntime, 1000);
  if (page === 'timeline') initTimeline();
  if (page === 'members') initMembers();
  if (page === 'album') initAlbum();
})();
