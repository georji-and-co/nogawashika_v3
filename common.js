/* ════════════════════════════
   鶴ヶ島のがわ歯科 v3 — common.js
════════════════════════════ */

/* ── ステータスバー ── */
function updateStatus() {
  const bar = document.getElementById('status-bar');
  const txt = document.getElementById('status-text');
  if (!bar || !txt) return;

  const now = new Date();
  const day = now.getDay(); // 0=日,1=月,...,6=土
  const t   = now.getHours() * 60 + now.getMinutes();

  const AM_S = 9 * 60 + 20;
  const AM_E = 13 * 60;
  const PM_S = 14 * 60;
  const isWeekend = day === 0 || day === 6;
  const isWed     = day === 3;
  const pmEnd     = isWeekend ? 17 * 60 : 18 * 60;

  let state = 'closed';
  let label = '本日は休診日です（水曜・祝日）';

  if (!isWed) {
    if (t < AM_S) {
      state = 'closed';
      label = `本日 9:20 開院予定`;
    } else if (t < AM_E) {
      state = 'open';
      label = '診療中（午前）— 受付は 13:00 まで';
    } else if (t < PM_S) {
      state = 'lunch';
      label = '昼休み中 — 午後は 14:00 より再開';
    } else if (t < pmEnd) {
      state = 'open';
      label = `診療中（午後）— 受付は ${isWeekend ? '17:00' : '18:00'} まで`;
    } else {
      state = 'closed';
      label = '本日の診療は終了しました';
    }
  }

  bar.className = `is-${state}`;
  txt.textContent = label;
}

updateStatus();
setInterval(updateStatus, 30000);

/* ── ヘッダースクロール ── */
const hdr = document.getElementById('main-header');
if (hdr) {
  window.addEventListener('scroll', () => {
    hdr.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });
}

/* ── ハンバーガー ── */
const ham = document.getElementById('ham-btn');
const drw = document.getElementById('nav-drawer');
if (ham && drw) {
  ham.addEventListener('click', () => {
    const open = ham.classList.toggle('open');
    drw.classList.toggle('open', open);
  });
  drw.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      ham.classList.remove('open');
      drw.classList.remove('open');
    });
  });
}

/* ── スクロールリビール ── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('revealed');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
  revealObs.observe(el);
});
