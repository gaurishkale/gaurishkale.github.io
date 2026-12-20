{
  const F = [
    { n: 'Gradient', k: 'G', c: '#ff6a00', img: 'img/main.jpg', w: 900, h: 1200, sec: '#gradient',
      alt: 'Gaurish in a pink shirt and sunglasses',
      t: 'The engineer. Trains models until the loss gives up. Current mission: AI/ML developer at Hitachi Payments.',
      p: ['Retina scans at 93.41%', 'Credit risk at 0.9587 AUC', 'RAG over 300-page reports', 'Talks to databases'],
      s: [['ML', 92], ['GenAI', 88], ['Vision', 78]] },
    { n: 'Hustle', k: 'H', c: '#12c49a', img: 'img/ecell.jpg', w: 1400, h: 933, sec: '#ecell',
      alt: 'E-Cell team in black jackets posing with giant letters',
      t: 'The former E-Cell secretary. Served as Secretary of the SIES GST entrepreneurship cell from 2025 to 2026, helping run Mumbai Matrix, Bizence and Pitchcraft.',
      p: ['Event summoning', 'Pitch radar', 'Team buff'],
      s: [['Hustle', 95], ['Network', 88], ['Free time', 10]] },
    { n: 'Throttle', k: 'T', c: '#ffc400', img: 'img/bike.jpg', w: 900, h: 1600, sec: '#throttle',
      alt: 'Gaurish on a motorbike in the mountains',
      t: 'The rider. Took a Meteor 350 and his dad about 4,500 km to Kedarnath, Badrinath and Mana, the last village of India.',
      p: ['~4,500 km range', 'Non-stop Gwalior to Pune', 'Himalayan trek unlocked'],
      s: [['Range', 95], ['Grit', 90], ['Sleep', 20]] },
    { n: 'Groove', k: 'G', c: '#ff3d8b', img: 'img/trophy.jpg', w: 900, h: 1585, sec: '#groove',
      alt: 'Dance team celebrating with a trophy',
      t: 'The dancer. Signed up 3 to 4 days before the competition, rehearsed a few times, had a blast, and somehow won the trophy anyway.',
      p: ['Last-minute entry', 'Crowd hype', 'Trophy secured'],
      s: [['Moves', 90], ['Crowd hype', 98], ['Planning', 8]] }
  ];
  const $ = id => document.getElementById(id);
  const ring = $('ring');
  const btns = [...ring.querySelectorAll('button')];
  const card = $('card');
  let cur = 0;

  function show(i, fx) {
    cur = (i + 4) % 4;
    const f = F[cur];
    document.documentElement.style.setProperty('--c', f.c);
    ring.style.transform = 'rotate(' + (-90 * cur) + 'deg)';
    btns.forEach((b, j) => {
      b.setAttribute('aria-pressed', String(j === cur));
      b.style.transform = 'rotate(' + (90 * cur) + 'deg)';
    });
    $('core').textContent = f.k;
    const img = $('fimg');
    img.src = f.img; img.alt = f.alt; img.width = f.w; img.height = f.h;
    card.classList.toggle('portrait', f.h > f.w);
    card.classList.toggle('land', f.h <= f.w);
    $('fname').textContent = f.n;
    $('ftag').textContent = 'Form ' + (cur + 1) + ' of 4';
    $('ftxt').textContent = f.t;
    $('fgo').href = f.sec;
    const pw = $('fpw'); pw.textContent = '';
    f.p.forEach(x => { const li = document.createElement('li'); li.textContent = x; pw.appendChild(li); });
    const st = $('fst'); st.textContent = '';
    const bars = f.s.map(x => {
      const row = document.createElement('div'); row.className = 'st';
      row.append(x[0]);
      const span = document.createElement('span'); const bar = document.createElement('i');
      bar.style.width = '0'; span.appendChild(bar); row.appendChild(span); st.appendChild(row);
      return [bar, x[1]];
    });
    requestAnimationFrame(() => requestAnimationFrame(() => bars.forEach(([b, v]) => b.style.width = v + '%')));
    if (fx) {
      const fl = $('flash');
      fl.classList.remove('go2'); card.classList.remove('pop');
      void fl.offsetWidth;
      fl.classList.add('go2'); card.classList.add('pop');
    }
  }

  btns.forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.i;
    if (i !== cur) show(i, true);
  }));
  ring.addEventListener('keydown', e => {
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') { show(cur + 1, true); btns[cur].focus(); e.preventDefault(); }
    else if (k === 'ArrowLeft' || k === 'ArrowUp') { show(cur - 1, true); btns[cur].focus(); e.preventDefault(); }
  });

  show(0, false);
}

/* ---- Ride route animation ---- */
{
  const svg = document.getElementById('tripsvg');
  const out = document.getElementById('rout');
  const ret = document.getElementById('rret');
  const bike = document.getElementById('bike');
  const gStops = document.getElementById('stops');
  const now = document.getElementById('tripnow');
  const btn = document.getElementById('tripgo');
  const lis = [...document.querySelectorAll('#routelist li')];
  const NS = 'http://www.w3.org/2000/svg';
  const S = [
    { n: 'Mumbai', p: out, f: 0, dy: 34, li: 0, c: 'Day 1: rolling out of Mumbai' },
    { n: 'Indore', p: out, f: .13, dy: -20, li: 0, c: 'Day 1: Indore, first stop' },
    { n: 'Shivpuri', p: out, f: .26, dy: 34, li: 1, c: 'Day 2: Shivpuri' },
    { n: 'Gwalior', p: out, f: .34, dy: -20, li: 1, c: 'Day 2 to 3: through Gwalior' },
    { n: 'Vrindavan', p: out, f: .45, dy: 34, li: 2, c: 'Day 3: Vrindavan, Prem Mandir darshan' },
    { n: 'Haridwar', p: out, f: .57, dy: -20, li: 3, c: 'Day 4: Haridwar, Ganga Aarti' },
    { n: 'Base village', p: out, f: .68, dy: 34, li: 4, c: 'Day 5: Kedarnath base village' },
    { n: 'Kedarnath', p: out, f: .77, dy: -20, li: 5, c: 'Day 6: Kedarnath trek, made it to the top' },
    { n: 'Joshimath', p: out, f: .86, dy: 34, li: 6, c: 'Joshimath: halt on the way to Badrinath' },
    { n: 'Badrinath', p: out, f: .935, dy: -20, li: 7, c: 'Badrinath: darshan and sightseeing' },
    { n: 'Mana', p: out, f: 1, dy: -22, li: 8, c: 'Mana: the last village of India. Final boss cleared' },
    { n: 'Gwalior', p: ret, f: .55, dy: -16, li: 9, c: 'Return: Gwalior, non-stop mode on' },
    { n: 'Pune (home)', p: ret, f: 1, dy: 32, li: 9, c: 'Home in Pune. About 4,500 km done' }
  ];
  const Lo = out.getTotalLength(), Lr = ret.getTotalLength();
  S.forEach(s => {
    const L = s.p === out ? Lo : Lr;
    const pt = s.p.getPointAtLength(s.f * L);
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'stop');
    const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', 9);
    const t = document.createElementNS(NS, 'text'); t.setAttribute('x', Math.min(Math.max(pt.x, 50), 950)); t.setAttribute('y', pt.y + s.dy); t.setAttribute('text-anchor', 'middle'); t.textContent = s.n;
    g.append(c, t); gStops.appendChild(g); s.el = g;
  });

  const TO = 11000, TR = 5000;
  let t0 = null, raf = null;
  function place(path, len, f) {
    const d = Math.min(f * len, len), a = path.getPointAtLength(Math.max(d - 2, 0)), b = path.getPointAtLength(Math.min(d + 2, len)), p = path.getPointAtLength(d);
    let ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
    let tf;
    if (b.x - a.x < 0) { let r = ang - 180; if (r < -180) r += 360; r = Math.max(-35, Math.min(35, r)); tf = 'rotate(' + r + ') scale(-1,1)'; }
    else { tf = 'rotate(' + Math.max(-35, Math.min(35, ang)) + ')'; }
    bike.setAttribute('transform', 'translate(' + p.x + ',' + (p.y - 4) + ') ' + tf);
  }
  function mark(phase, f) {
    let last = null;
    S.forEach(s => {
      const passed = s.p === out ? (phase > 0 || f >= s.f) : (phase > 0 && f >= s.f);
      s.el.classList.toggle('on', passed);
      if (passed) last = s;
    });
    if (last) {
      if (now.textContent !== last.c) now.textContent = last.c;
      lis.forEach((li, i) => li.classList.toggle('lit', i === last.li));
    }
  }
  function frame(ts) {
    if (t0 === null) t0 = ts;
    const e = ts - t0;
    if (e < TO) { const f = e / TO; place(out, Lo, f); mark(0, f); }
    else { const f = Math.min((e - TO) / TR, 1); place(ret, Lr, f); mark(1, f); if (f >= 1) { raf = null; return; } }
    raf = requestAnimationFrame(frame);
  }
  function play() { if (raf) cancelAnimationFrame(raf); t0 = null; raf = requestAnimationFrame(frame); }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { place(ret, Lr, 1); mark(1, 1); }
  else {
    place(out, Lo, 0); mark(0, 0);
    const tripObs = new IntersectionObserver(es => { if (es[0].isIntersecting) { play(); tripObs.disconnect(); } }, { threshold: .4 });
    tripObs.observe(document.getElementById('trip'));
  }
  btn.addEventListener('click', () => { if (reduce) { place(ret, Lr, 1); mark(1, 1); } else play(); });
}

/* ---- Project detail dialogs ---- */
document.querySelectorAll('[data-open]').forEach(b => {
  const d = document.getElementById(b.dataset.open);
  if (!d) return;
  b.addEventListener('click', () => { d.showModal(); d.scrollTop = 0; document.body.classList.add('lock'); });
  d.addEventListener('close', () => document.body.classList.remove('lock'));
  d.addEventListener('click', e => { if (e.target === d) d.close(); });
  d.querySelector('.pclose').addEventListener('click', () => d.close());
});
