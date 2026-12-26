/* برف تعاملی - Shadow Core Studio
   موس روی برف: پاک کردن | کشیدن از داخل برف: ساخت گلوله | گلوله روی گلوله: آدم‌برفی */
(() => {
  const cv = document.createElement('canvas'), x = cv.getContext('2d');
  cv.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:98';
  document.body.appendChild(cv);

  const btn = document.createElement('button');
  btn.style.cssText = 'position:fixed;right:12px;top:60px;z-index:101;background:#111118;color:#EDEDED;border:1px solid #6A1B9A;border-radius:6px;padding:8px 10px;cursor:pointer';
  document.body.appendChild(btn);

  const STEP = 6, MAX = 90;          // عرض هر ستون و حداکثر ارتفاع برف
  const SPEED = 2.5;                 // سرعت بارش: عدد بزرگ‌تر = تندتر
  let W, H, pile = [], flakes = [], balls = [], bits = [], held = null, last = null;
  let on = true;
  try { on = localStorage.getItem('snow') !== 'off'; } catch (e) {}

  const newFlake = y => ({ x: Math.random() * W, y, r: 1 + Math.random() * 2, v: SPEED * (.5 + Math.random()), p: Math.random() * 6 });

  function resize() {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    const n = Math.ceil(W / STEP) + 1;
    pile = Array.from({ length: n }, (_, i) => pile[i] || 0);
    flakes = Array.from({ length: Math.min(160, W / 7 | 0) }, () => newFlake(Math.random() * H));
    balls.forEach(b => b.x = Math.min(b.x, W - b.r));
  }
  const col = px => Math.max(0, Math.min(pile.length - 1, Math.round(px / STEP)));
  const top = px => H - pile[col(px)];

  function dig(px, width, amount) {
    let got = 0;
    for (let i = col(px - width); i <= col(px + width); i++) {
      const d = Math.min(pile[i], amount);
      pile[i] -= d; got += d;
    }
    return got;
  }

  // توپی که زیر این توپ قرار دارد (برای چیدن روی هم)
  const under = b => balls
    .filter(o => o !== b && o !== held && o.y > b.y && Math.abs(o.x - b.x) < o.r + b.r * .5)
    .sort((a, c) => a.y - c.y)[0];

  function face(b, hasBase) {
    const s = b.r;
    x.fillStyle = '#1a1020';
    [[-.35, -.2], [.35, -.2]].forEach(([dx, dy]) => { x.beginPath(); x.arc(b.x + dx * s, b.y + dy * s, s * .1, 0, 7); x.fill(); });
    x.fillStyle = '#FF8A20';
    x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(b.x + s * .7, b.y + s * .12); x.lineTo(b.x, b.y + s * .22); x.fill();
    x.fillStyle = '#1a1020';
    x.fillRect(b.x - s * .65, b.y - s * 1.05, s * 1.3, s * .18);   // لبه کلاه
    x.fillRect(b.x - s * .4, b.y - s * 1.65, s * .8, s * .65);     // کلاه
    if (hasBase) {
      x.strokeStyle = '#7a4a2a'; x.lineWidth = Math.max(2, s * .1); x.lineCap = 'round';
      [-1, 1].forEach(d => {                                       // دست‌های چوبی
        x.beginPath(); x.moveTo(b.x + d * s * .8, b.y + s * 1.2); x.lineTo(b.x + d * s * 2, b.y + s * .6);
        x.moveTo(b.x + d * s * 1.6, b.y + s * .8); x.lineTo(b.x + d * s * 1.75, b.y + s * .4); x.stroke();
      });
      [1.25, 1.65].forEach(k => { x.beginPath(); x.arc(b.x, b.y + s * k, s * .1, 0, 7); x.fill(); }); // دکمه‌ها
    }
    if (hasBase) { x.fillStyle = '#6A1B9A'; x.fillRect(b.x - s * .75, b.y + s * .7, s * 1.5, s * .28); } // شال
  }

  function smash(b) {
    balls.splice(balls.indexOf(b), 1);
    for (let i = 0; i < 24; i++) bits.push({ x: b.x, y: b.y, vx: (Math.random() - .5) * 8, vy: (Math.random() - .8) * 8, life: 1 });
  }

  function tick() {
    requestAnimationFrame(tick);
    x.clearRect(0, 0, W, H);
    if (!on) return;

    x.fillStyle = '#eef0ff';
    flakes.forEach((f, i) => {
      f.y += f.v; f.p += .02; f.x += Math.sin(f.p) * .4;
      if (f.y >= top(f.x)) {
        const c = col(f.x);
        if (pile[c] < MAX) { pile[c] += f.r * .9; if (c > 0) pile[c - 1] += f.r * .4; if (c < pile.length - 1) pile[c + 1] += f.r * .4; }
        flakes[i] = newFlake(-5);
      }
      x.beginPath(); x.arc(f.x, f.y, f.r, 0, 7); x.fill();
    });

    x.beginPath(); x.moveTo(0, H);
    pile.forEach((h, i) => x.lineTo(i * STEP, H - h));
    x.lineTo(W, H); x.fill();

    bits = bits.filter(p => (p.life -= .025) > 0);
    bits.forEach(p => { p.vy += .3; p.x += p.vx; p.y += p.vy; x.globalAlpha = p.life; x.beginPath(); x.arc(p.x, p.y, 3, 0, 7); x.fill(); });
    x.globalAlpha = 1;

    balls.slice().sort((a, b) => b.y - a.y).forEach(b => {
      const base = under(b);
      if (b !== held) {
        const floor = base ? base.y - base.r * .85 - b.r * .8 : top(b.x) - b.r * .8;
        b.vy += .4; b.y += b.vy; b.x += b.vx;
        if (b.x < b.r || b.x > W - b.r) {          // برخورد به دیوار
          b.x = Math.max(b.r, Math.min(W - b.r, b.x));
          if (Math.abs(b.vx) > 9) return smash(b);  // ضربه محکم: پخش می‌شود
          b.vx *= -.6;                              // ضربه آرام: برمی‌گردد
        }
        if (b.y >= floor) { b.y = floor; b.vy = 0; b.vx *= .9;
          if (base && Math.abs(b.vx) < 3) { b.x += (base.x - b.x) * .2; b.vx = 0; } // وسط توپ زیری می‌نشیند
        }
      }
      const g = x.createRadialGradient(b.x - b.r * .3, b.y - b.r * .3, 1, b.x, b.y, b.r);
      g.addColorStop(0, '#fff'); g.addColorStop(1, '#bfc2e6');
      x.fillStyle = g; x.beginPath(); x.arc(b.x, b.y, b.r, 0, 7); x.fill();
      const covered = balls.some(o => o !== b && o.y < b.y && Math.abs(o.x - b.x) < b.r + o.r * .5);
      if (base && !covered && b !== held) face(b, true);
    });
  }

  // گرفتن توپ یا برداشتن برف
  function down(e) {
    if (!on || e.target.closest('a,button,canvas')) return false;
    const px = e.clientX, py = e.clientY;
    held = balls.slice().reverse().find(b => Math.hypot(px - b.x, py - b.y) < b.r + 14) || null;
    if (!held && py > H - MAX - 30 && balls.length < 20) {
      dig(px, 18, 8);
      held = { x: px, y: py, r: 18, vx: 0, vy: 0 };
      balls.push(held);
    }
    if (held) { held.vx = held.vy = 0; held.t = performance.now(); }
    last = px;
    return !!held;
  }
  function move(px, py) {
    if (!on) return;
    if (held) {
      const dist = Math.abs(px - last);
      held.vx = (px - held.x) * .8; held.vy = (py - held.y) * .8;   // سرعت پرتاب
      held.x = px; held.y = py; held.t = performance.now();
      if (py + held.r > top(px) - 6 && dist) {   // غلت خوردن روی برف = بزرگ‌تر شدن
        const got = dig(px, held.r * .6, dist * .25);
        held.r = Math.min(45, held.r + got * .02);
      }
    } else if (py > top(px) - 15) dig(px, 20, 7); // پارو کردن
    last = px;
  }

  addEventListener('pointerdown', e => { if (down(e)) e.preventDefault(); });
  addEventListener('pointermove', e => move(e.clientX, e.clientY));
  function release() {
    if (held) {
      if (performance.now() - held.t > 80 || Math.hypot(held.vx, held.vy) < 12) held.vx = held.vy = 0;   // مکث = گذاشتن، نه پرتاب
      held.vx = Math.max(-30, Math.min(30, held.vx));
      held.vy = Math.max(-18, Math.min(18, held.vy));
    }
    held = null;
  }
  addEventListener('pointerup', release);
  addEventListener('pointercancel', () => held = null);
  // روی موبایل وقتی توپ در دست است صفحه اسکرول نشود
  addEventListener('touchstart', e => { const t = e.touches[0]; if (down({ target: e.target, clientX: t.clientX, clientY: t.clientY })) e.preventDefault(); }, { passive: false });
  addEventListener('touchmove', e => { if (held) { e.preventDefault(); move(e.touches[0].clientX, e.touches[0].clientY); } }, { passive: false });
  addEventListener('touchend', release);
  // دوبار کلیک روی توپ = خراب کردن
  addEventListener('dblclick', e => {
    const i = balls.findIndex(b => Math.hypot(e.clientX - b.x, e.clientY - b.y) < b.r);
    if (i > -1) balls.splice(i, 1);
  });

  const label = () => btn.textContent = on ? '❄ Snow: on' : '❄ Snow: off';
  btn.onclick = () => {
    on = !on; held = null; label();
    try { localStorage.setItem('snow', on ? 'on' : 'off'); } catch (e) {}
  };

  addEventListener('resize', resize);
  label(); resize(); tick();
})();
