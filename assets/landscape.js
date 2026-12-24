// The map in the hero is a loss surface: a sum of smooth hills and hollows.
// A click starts a search there, which rolls downhill with a little momentum.
{
  // [height, centre x, centre y, width, height, rotation], in the units of the SVG it matches
  const maps = {
    wide: { shore: 0.172, w: 1600, h: 900, starts: [[1180, 60], [1290, 560], [760, 110]],
      g: [[-0.62,430,430,620,430,0.15],[0.42,1240,250,330,230,0.5],[-0.36,1010,800,170,120,0.3],[0.30,1500,820,230,260,0],[-0.30,1530,80,150,130,0.4],[0.22,820,40,190,120,0]] },
    tall: { shore: 0.27, w: 800, h: 1200, starts: [[690, 170], [300, 860], [470, 790]],
      g: [[-0.62,330,360,560,430,0.1],[0.42,560,930,300,230,0.5],[-0.34,130,1080,170,130,0.3],[-0.30,760,700,110,130,0.4],[0.25,760,60,170,160,0]] },
  };
  const hero = document.querySelector('.hero'), cv = hero.querySelector('canvas'), c = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const narrow = matchMedia('(max-width: 820px)');
  let map, scale, top, runs = [], raf = 0;

  const loss = (x, y) => map.g.reduce((z, [a, cx, cy, sx, sy, r]) => {
    const dx = x - cx, dy = y - cy, u = (Math.cos(r) * dx + Math.sin(r) * dy) / sx, v = (Math.cos(r) * dy - Math.sin(r) * dx) / sy;
    return z + a * Math.exp(-(u * u + v * v));
  }, 0.55);

  function path(x, y) {
    const p = [[x, y]]; let vx = 0, vy = 0;
    // stop at the shore of the darkest band, so trails stay off the text inside it
    for (let i = 0; i < 420 && loss(x, y) > map.shore; i++) {
      const gx = (loss(x + 1, y) - loss(x - 1, y)) / 2, gy = (loss(x, y + 1) - loss(x, y - 1)) / 2;
      vx = vx * 0.93 - gx * 260; vy = vy * 0.93 - gy * 260;
      x += vx; y += vy; p.push([x, y]);
      if (i > 30 && Math.hypot(vx, vy) < 0.12) break;
    }
    return p;
  }

  function draw() {
    raf = 0;
    const d = cv.width / cv.clientWidth;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height);
    c.setTransform(d * scale, 0, 0, d * scale, 0, d * top);
    let moving = false;
    for (const r of runs) {
      if (r.i < r.p.length - 1) { r.i = Math.min(r.p.length - 1, r.i + 1.6); moving = true; }
      const n = Math.floor(r.i), [x, y] = r.p[n];
      c.beginPath(); r.p.slice(0, n + 1).forEach(([a, b], k) => k ? c.lineTo(a, b) : c.moveTo(a, b));
      c.strokeStyle = '#fff'; c.lineWidth = 3 / scale; c.lineJoin = c.lineCap = 'round'; c.stroke();
      c.beginPath(); c.arc(r.p[0][0], r.p[0][1], 5 / scale, 0, 7); c.fillStyle = '#fff'; c.fill();
      c.beginPath(); c.arc(x, y, 10 / scale, 0, 7); c.fill(); c.strokeStyle = '#3d0b34'; c.lineWidth = 4 / scale; c.stroke();
    }
    if (moving) raf = requestAnimationFrame(draw);
  }
  const go = () => { if (!raf) raf = requestAnimationFrame(draw); };

  function add(x, y) {
    const p = path(x, y);
    runs.push({ p, i: still ? p.length - 1 : 0 });
    if (runs.length > 8) runs.shift();
    go();
  }

  function size() {
    const w = cv.clientWidth, h = cv.clientHeight; if (!w) return;
    const next = narrow.matches ? maps.tall : maps.wide, d = Math.min(devicePixelRatio || 1, 2);
    cv.width = w * d; cv.height = h * d;
    if (next !== map) { map = next; runs = []; map.starts.forEach(s => add(...s)); }
    // same fit as object-fit: cover; object-position: 0 50%
    scale = Math.max(w / map.w, h / map.h); top = (h - map.h * scale) / 2;
    go();
  }

  const watch = new ResizeObserver(size); watch.observe(cv);
  hero.addEventListener('click', e => {
    if (e.target.closest('a,button')) return;
    const b = cv.getBoundingClientRect();
    add((e.clientX - b.left) / scale, (e.clientY - b.top - top) / scale);
  });
  document.getElementById('drop').addEventListener('click', () => {
    const w = cv.clientWidth / scale, h = cv.clientHeight / scale, y0 = -top / scale;
    let x, y, n = 0;
    do { x = Math.random() * w; y = y0 + Math.random() * h; } while (loss(x, y) < 0.45 && ++n < 60);
    add(x, y);
  });
}
