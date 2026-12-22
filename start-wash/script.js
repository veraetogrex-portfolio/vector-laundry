// VECTOR Laundry · Start a wash — zero dependencies.
// The markup in index.html is Linden Laundry, Elm Street, on Tue, Dec 22, 2026 at 14:02: Washer 04 is paid and ready.
// Machines: Start wash lights the door lock, the drum with the laundry turns behind the glass and keeps rocking; the timer counts down from 27:00.
// My wash: Finish time puts the clock under the cycle bar and Ready at 14:29 at its right end.
// Receipts: Price details folds open the lines of the payment.
;(() => {
  'use strict';

  const mount = (root) => {
    const cfg = JSON.parse(root.dataset.cfg);
    const q = (s, el = root) => el.querySelector(s), qa = (s, el = root) => [...el.querySelectorAll(s)];
    const st = { view: 'machines', run: false, scale: 'phases', open: false, t0: 0 };
    const raf = new Set();
    const loop = (fn) => { let id; const step = (now) => { raf.delete(id); if (fn(now) !== false) { id = requestAnimationFrame(step); raf.add(id); } }; id = requestAnimationFrame(step); raf.add(id); };
    const text = (el, v) => { if (el) el.textContent = v; };

    // ——— views ———
    const setView = (v) => {
      st.view = v;
      qa('[data-view]').forEach(el => el.classList.toggle('is-on', el.dataset.view === v));
      qa('[data-nav]').forEach(a => a.dataset.nav === v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    };
    qa('[data-nav]').forEach(a => a.addEventListener('click', e => {
      e.preventDefault();
      if (a.dataset.nav in cfg.views) setView(a.dataset.nav);
    }));

    // ——— Machines: the drum and the timer ———
    const drum = q('[data-view="machines"] [data-drum]');
    const ease = { out: k => 1 - Math.pow(1 - k, 3), io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2 };
    // the laundry lifts with the first turn (34°), falls back (12°), then the drum rocks 12° ↔ −10° every 1.6 s
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;   // reduced motion: the drum stands at its settled angle, no rocking
    const angle = (ms) => calm ? 12 : ms < 520 ? 34 * ease.out(ms / 520)
      : ms < 880 ? 34 - 22 * ease.io((ms - 520) / 360)
      : 1 + 11 * Math.cos(2 * Math.PI * (ms - 880) / 1600);
    const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const left = (now) => Math.max(0, cfg.seconds - Math.floor((now - st.t0) / 1000));
    const showLeft = (s) => {
      const t = mmss(s);
      text(q('[data-timer]'), t); text(q('[data-left]'), t);
      text(q('[data-tile04]'), cfg.tile.run.replace('{t}', t));
    };
    const setRun = (run) => {
      st.run = run;
      root.classList.toggle('is-run', run);
      q('[data-lock]').classList.toggle('is-on', run);
      q('[data-panel]').classList.toggle('is-run', run);
      const pill = q('[data-mpill]');
      pill.className = 'lf-pill ' + (run ? 'is-run' : 'is-ready'); text(pill, run ? 'Washing' : 'Ready to start');
      text(q('[data-tlabel]'), run ? 'Time left' : 'Program time');
      q('[data-tcap]').innerHTML = run ? cfg.tcap.run : cfg.tcap.ready;
      q('[data-start]').hidden = run; q('[data-running]').hidden = !run;
      text(q('[data-navmeta]'), run ? '27 min' : '');
      if (!run) { drum.style.setProperty('--spin', '0deg'); showLeft(cfg.seconds); text(q('[data-tile04]'), cfg.tile.ready); }
    };
    const start = () => {
      if (st.run) return;
      st.t0 = performance.now();
      setRun(true);
      showLeft(cfg.seconds);
      loop((now) => {
        drum.style.setProperty('--spin', angle(now - st.t0).toFixed(2) + 'deg');
        const s = left(now);
        if (q('[data-timer]').textContent !== mmss(s)) showLeft(s);
        return st.run;
      });
    };
    q('[data-start]').addEventListener('click', start);

    // ——— My wash: phases or finish time ———
    const track = q('[data-track]');
    const setScale = (k) => {
      st.scale = k;
      track.dataset.scaleNow = k;
      qa('[data-scale]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.scale === k)));
    };
    qa('[data-scale]').forEach(b => b.addEventListener('click', () => setScale(b.dataset.scale)));

    // ——— Receipts: price details ———
    const fold = q('[data-fold]'), details = q('[data-details]');
    const setOpen = (open) => {
      st.open = open;
      fold.classList.toggle('is-open', open);
      details.setAttribute('aria-expanded', String(open));
    };
    details.addEventListener('click', () => setOpen(!st.open));

    const reset = () => {
      raf.forEach(cancelAnimationFrame); raf.clear();
      root.classList.add('is-cut');
      setView('machines'); setRun(false); setScale('phases'); setOpen(false);
      void root.offsetWidth;
      root.classList.remove('is-cut');
    };
    reset();
    root.lf = { reset, setView, start, setScale, setOpen, state: st };
  };

  document.querySelectorAll('.lf[data-live]').forEach(mount);
})();
