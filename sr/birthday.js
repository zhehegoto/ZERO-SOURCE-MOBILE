/* =========================================================
   零源机构 · 生日特辑公共脚本
   音乐 / 倒计时 / 打字机 / 极光花瓣 —— 五页共用，各页交互不同
   ========================================================= */
(function () {
  'use strict';
  const body = document.body;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = n => String(n).padStart(2, '0');

  /* ---------------- 生日倒计时（指向下一次生日，当天归零） ---------------- */
  (function countdown() {
    const box = document.querySelector('.bd-count');
    if (!box) return;
    const month = parseInt(body.dataset.birthMonth, 10) || 1;
    const day = parseInt(body.dataset.birthDay, 10) || 1;
    const els = {
      d: box.querySelector('[data-cd="d"]'),
      h: box.querySelector('[data-cd="h"]'),
      m: box.querySelector('[data-cd="m"]'),
      s: box.querySelector('[data-cd="s"]')
    };
    function tick() {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const thisYear = new Date(now.getFullYear(), month - 1, day).getTime();
      let target;
      if (today === thisYear) {
        box.classList.add('is-today');
        if (els.d) els.d.textContent = '0';
        if (els.h) els.h.textContent = '00';
        if (els.m) els.m.textContent = '00';
        if (els.s) els.s.textContent = '00';
        return;
      }
      target = thisYear < today ? new Date(now.getFullYear() + 1, month - 1, day).getTime() : thisYear;
      const diff = Math.max(0, target - now.getTime());
      if (els.d) els.d.textContent = String(Math.floor(diff / 86400000));
      if (els.h) els.h.textContent = pad(Math.floor((diff % 86400000) / 3600000));
      if (els.m) els.m.textContent = pad(Math.floor((diff % 3600000) / 60000));
      if (els.s) els.s.textContent = pad(Math.floor((diff % 60000) / 1000));
    }
    tick();
    setInterval(tick, 1000);
  })();

  /* ---------------- 音乐 ---------------- */
  (function music() {
    const btn = document.getElementById('musicBtn');
    const label = document.getElementById('musicLabel');
    const ico = document.getElementById('musicIcon');
    const slider = document.getElementById('volumeControl');
    let audio = null;
    function ensure() {
      if (!audio) {
        audio = new Audio(body.dataset.music || '../../paper-assets/audio/sr.mp3');
        audio.loop = true;
        audio.volume = slider ? parseFloat(slider.value) : 0.38;
      }
      return audio;
    }
    function sync(playing) {
      if (btn) {
        btn.classList.toggle('is-playing', playing);
        btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
        btn.setAttribute('aria-label', playing ? '暂停生日音乐' : '播放生日音乐');
      }
      if (label) label.textContent = playing ? '暂停音乐' : '播放音乐';
      if (ico) ico.textContent = playing ? '♫' : '♪';
    }
    if (btn) {
      sync(false);
      btn.addEventListener('click', function () {
        const a = ensure();
        if (a.paused) {
          a.play().then(() => sync(true)).catch(() => sync(false));
        } else {
          a.pause();
          sync(false);
        }
      });
    }
    if (slider) slider.addEventListener('input', () => { if (audio) audio.volume = parseFloat(slider.value); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && audio && !audio.paused) { audio.pause(); sync(false); } });
  })();

  /* ---------------- 通用：启封 / 翻开 一类抽屉式揭示 ---------------- */
  function setButtonLabel(btn, open) {
    const openLabel = btn.dataset.labelOpen || '';
    const closeLabel = btn.dataset.labelClose || '';
    if (!openLabel && !closeLabel) return;
    // 保留按钮内可能存在的数字/图标子节点，这里五个页面按钮都只有纯文本
    btn.textContent = open ? (closeLabel || openLabel) : (openLabel || closeLabel);
  }

  /* ---------------- GOTO：打字机信笺 ---------------- */
  function playGotoLetter(open) {
    const lines = Array.from(document.querySelectorAll('#gotoLetter .type-line'));
    let timers = window.__gotoTimers || (window.__gotoTimers = []);
    timers.forEach(clearTimeout);
    timers.length = 0;
    lines.forEach(line => { line.textContent = ''; });
    if (!open) return;
    let delay = 260;
    lines.forEach(line => {
      const text = line.dataset.typeLine || '';
      const myDelay = delay;
      timers.push(setTimeout(() => {
        if (reduceMotion) { line.textContent = text; return; }
        let i = 0;
        (function type() {
          if (i <= text.length) {
            line.textContent = text.slice(0, i);
            i++;
            timers.push(setTimeout(type, 58));
          }
        })();
      }, myDelay));
      delay += Math.min(2600, text.length * 62 + 320);
    });
  }

  /* ---------------- LILY：极光花瓣 ---------------- */
  function bloomLily() {
    const layer = document.querySelector('#liGarden .petal-layer');
    if (!layer) return;
    if (!reduceMotion) {
      for (let i = 0; i < 20; i++) {
        const p = document.createElement('i');
        p.className = 'petal';
        p.style.setProperty('--x', (8 + Math.random() * 84) + '%');
        p.style.setProperty('--dx', (Math.random() * 220 - 110) + 'px');
        p.style.setProperty('--dy', (160 + Math.random() * 220) + 'px');
        p.style.setProperty('--rot', (Math.random() * 420 - 210) + 'deg');
        p.style.setProperty('--delay', (Math.random() * 0.5) + 's');
        p.style.animationDuration = (1.9 + Math.random() * 1.4) + 's';
        layer.appendChild(p);
        setTimeout(() => p.remove(), 3800);
      }
    }
  }

  /* ---------------- ECH0：终端逐行输出 ---------------- */
  let termRunning = false;
  function runTerminal() {
    const box = document.getElementById('liuTerm');
    const btn = document.getElementById('runProgram');
    if (!box || !btn || termRunning) return;
    const lines = Array.from(box.querySelectorAll('.liu-line'));
    const finalEl = box.querySelector('.liu-final');
    lines.forEach(l => l.classList.remove('shown'));
    if (finalEl) finalEl.classList.remove('shown');
    termRunning = true;
    btn.disabled = true;
    btn.textContent = '正在运行生日程序…';
    const gap = reduceMotion ? 0 : 360;
    lines.forEach((line, i) => {
      setTimeout(() => { line.classList.add('shown'); }, 180 + i * gap);
    });
    const finalDelay = 180 + lines.length * gap + (reduceMotion ? 0 : 360);
    setTimeout(() => {
      if (finalEl) finalEl.classList.add('shown');
      termRunning = false;
      btn.disabled = false;
      btn.textContent = '再次运行生日程序';
    }, finalDelay);
  }
  const runBtn = document.getElementById('runProgram');
  if (runBtn) runBtn.addEventListener('click', runTerminal);
  // 终端页进入后自动跑一次生日程序，之后可随时再次运行
  if (runBtn) setTimeout(runTerminal, 700);

  /* ---------------- 通用揭示按钮 ---------------- */
  document.querySelectorAll('[data-open-target]').forEach(btn => {
    btn.addEventListener('click', function () {
      const target = document.querySelector(btn.dataset.openTarget);
      if (!target) return;
      const opening = !target.classList.contains('is-open');
      target.classList.toggle('is-open', opening);
      if (target.id === 'liGarden') target.classList.toggle('is-bloomed', opening);
      btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      setButtonLabel(btn, opening);
      if (target.id === 'gotoLetter') playGotoLetter(opening);
      if (target.id === 'liGarden' && opening) bloomLily();
    });
  });

  /* 初始 aria-expanded */
  document.querySelectorAll('[data-open-target]').forEach(btn => btn.setAttribute('aria-expanded', 'false'));

  /* 如果地址带 #gotoLetter 之类的锚点不自动展开，保持手动点击的仪式感 */
})();
