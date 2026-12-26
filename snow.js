// 下雪：背景的雪花，加上慢慢積在貓咪、大字、跑馬燈、按鈕和標題上的雪。
// 不想要的時候，把 index.html 最後面那行 <script src="snow.js"></script> 刪掉就好。
(() => {
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');   // 系統設了「減少動態效果」的人，看到的是靜止的雪
  const rnd = (min, max) => min + Math.random() * (max - min);

  // 雪花的顏色由遠到近。side 是兩側空白處；text 是文字後面，要淡才好讀；pile 是積雪
  const COLORS = {
    dark:  { side: ['#4d4455', '#93899a', '#f7f2ea'], text: ['#292330', '#38303f', '#403746'], pile: '#f7f2ea' },
    light: { side: ['#cbe3e7', '#9ccad2', '#66adb8'], text: ['#eff7f8', '#e3f0f2', '#d5e8eb'], pile: '#b7dbe1' }
  };
  let color;

  /* ---------- 雪花：在很小的畫布上畫，再放大，所以每一點都是方的 ---------- */
  const sky = document.createElement('canvas');
  sky.id = 'snow';
  sky.setAttribute('aria-hidden', 'true');
  document.body.prepend(sky);
  const g = sky.getContext('2d');
  const flakes = [];
  let W, H, small, left, right;

  function flake(anywhere) {
    const near = [0, 0, 1, 1, 1, 2, 2][Math.floor(Math.random() * 7)];   // 0 遠、1 中、2 近
    return { near, x: rnd(0, W), y: anywhere ? rnd(0, H) : rnd(-12, -2), speed: [.24, .44, .74][near] * rnd(.85, 1.15), sway: rnd(0, 6.3) };
  }

  function size() {
    small = innerWidth < 700;
    const dot = small ? 2 : 3;
    // 手機捲動時網址列會伸縮，所以直接用整個螢幕的高度，畫面才不會跳
    const w = Math.ceil(innerWidth / dot), h = Math.ceil((small ? Math.max(innerHeight, screen.height) : innerHeight) / dot);
    if (w === W && h === H) return;
    W = sky.width = w;
    H = sky.height = h;
    sky.style.width = w * dot + 'px';
    sky.style.height = h * dot + 'px';
    const page = document.querySelector('.page').getBoundingClientRect();
    left = (page.left - 22) / dot;
    right = (page.right + 22) / dot;
    const count = Math.round(W * H / (small ? 780 : 620));   // 數字越小，雪越多
    while (flakes.length < count) flakes.push(flake(true));
    flakes.length = count;
  }

  function fall(t, step) {
    const wind = Math.sin(t / 6500) * .16 + .05;
    flakes.forEach((f, i) => {
      f.y += f.speed * step;
      f.x += (wind * .6 + Math.sin(t / 800 + f.sway) * .07) * (f.near + 1) * step;
      if (f.y > H + 2) flakes[i] = flake(false);
      else if (f.x < -3) f.x = W + 2;
      else if (f.x > W + 3) f.x = -2;
    });
  }

  function draw() {
    g.clearRect(0, 0, W, H);
    for (const f of flakes) {
      const x = Math.round(f.x), y = Math.round(f.y);
      g.fillStyle = (small || (x > left && x < right) ? color.text : color.side)[f.near];
      if (f.near < 2) g.fillRect(x, y, 1, 1);
      else { g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); }   // 近的雪花是小十字
    }
  }

  /* ---------- 積雪：貼在東西的上緣，大約 12 秒積到最高 ---------- */
  const piles = [];
  const begin = performance.now() + 1600;   // 等大字的開場動畫結束再開始積

  // 寬度會因為切換語言、字型載入、視窗大小而改變，變了就重新排一次
  const watch = new ResizeObserver(list => list.forEach(({ target }) => shape(piles.find(p => p.canvas === target))));

  function addPile(host, place) {
    const canvas = document.createElement('canvas');
    canvas.className = 'pile';
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, place);
    host.append(canvas);
    piles.push({ canvas, a: rnd(0, 6.3), b: rnd(0, 6.3), columns: [], from: begin, level: 0 });   // level：0 還沒積，4 最高
    watch.observe(canvas);
  }

  function shape(p) {
    const n = Math.max(4, Math.round(p.canvas.clientWidth / 3));
    if (n === p.columns.length) return;
    p.canvas.width = n;
    p.canvas.height = 6;
    p.columns = Array.from({ length: n }, (_, i) => {
      const wave = 2.5 + Math.sin(i / 8 + p.a) * 1.1 + Math.sin(i / 3 + p.b) * .6 + rnd(-.25, .25);
      const edge = 1 + Math.min(i, n - 1 - i) * .8;   // 兩端比較薄
      return { top: Math.round(Math.min(4, edge, Math.max(1, wave))), drip: i > 0 && i < n - 1 && Math.random() < .3 };
    });
    paint(p);
  }

  function paint(p) {
    const c = p.canvas.getContext('2d');
    c.clearRect(0, 0, p.canvas.width, 6);
    if (!p.level) return;
    c.fillStyle = color.pile;
    p.columns.forEach(({ top, drip }, i) => {
      const h = Math.min(top, p.level);
      c.fillRect(i, 5 - h, 1, h + (drip && p.level > 2 ? 1 : 0));
    });
  }

  function setLevel(p, n) {
    if (n === p.level) return;
    p.level = n;
    paint(p);
  }

  document.querySelectorAll('.banner, .led, .jump a, h2').forEach(el => addPile(el, { left: 0, width: '100%', bottom: 'calc(100% - 3px)' }));
  // 大字 lizcyy 每一筆的上緣，單位是字的大小：[左, 右, 上]。改了大字，這裡也要跟著改
  [[.061, .188, .182], [.31, .437, .182], [.549, 1.03, .353], [1.21, 1.514, .353],
   [1.696, 1.823, .353], [2.05, 2.177, .353], [2.299, 2.426, .353], [2.653, 2.779, .353]].forEach(([a, b, y]) =>
    addPile(document.querySelector('h1'), { left: a + 'em', width: b - a + 'em', top: `calc(${y}em - 15px)` }));

  /* ---------- 點貓咪：帽子抖一下，上面的雪掉下來，再慢慢積回去 ---------- */
  const banner = document.querySelector('.banner');
  const dust = document.createElement('canvas');
  dust.className = 'dust';
  dust.setAttribute('aria-hidden', 'true');
  const UP = 72;   // 照片上緣再往上幾點，是帽子的高度
  let bits = [];

  banner.addEventListener('click', () => {
    if (calm.matches) return;
    const w = dust.width = Math.ceil(banner.clientWidth / 3), h = dust.height = UP + 110;
    Object.assign(dust.style, { left: 0, top: -UP * 3 + 'px', width: w * 3 + 'px', height: h * 3 + 'px' });
    banner.append(dust);
    for (let i = 0; i < 90; i++) {
      const x = rnd(.08, .92);   // 帽子是斜的，愈靠兩邊的雪愈低
      bits.push({ x: x * w, y: UP - rnd(0, 1) * 55 * Math.sin(x * Math.PI), vx: rnd(-.5, .5), vy: rnd(-1.4, .2), big: Math.random() < .3 });
    }
    banner.classList.remove('shake');
    void banner.offsetWidth;   // 連續點的時候，動畫才會重來
    banner.classList.add('shake');
    const pile = piles.find(p => p.canvas.parentNode === banner);
    pile.from = performance.now() + 1200;
  });

  function shed(step) {
    if (!bits.length) return;
    const c = dust.getContext('2d');
    c.clearRect(0, 0, dust.width, dust.height);
    c.fillStyle = color.pile;
    bits = bits.filter(b => {
      b.vy = Math.min(2.6, b.vy + .16 * step);
      b.x += b.vx * step;
      b.y += b.vy * step;
      const s = b.big ? 2 : 1;
      c.fillRect(Math.round(b.x), Math.round(b.y), s, s);
      return b.y < dust.height;
    });
    if (!bits.length) dust.remove();
  }

  /* ---------- 開始 ---------- */
  let last = 0, id;
  const next = () => { cancelAnimationFrame(id); id = requestAnimationFrame(tick); };

  function tick(t) {
    if (calm.matches) { piles.forEach(p => setLevel(p, 4)); draw(); return; }
    next();
    if (t - last < 32) return;   // 一秒大約 30 格就夠，比較省電；切到別的分頁時瀏覽器會自動暫停
    const step = Math.min(3, (t - last) / 33);
    fall(t, step);
    draw();
    shed(step);
    piles.forEach(p => setLevel(p, Math.max(0, Math.min(4, Math.floor((t - p.from) / 3500) + 1))));
    last = t;
  }

  function theme() {
    color = COLORS[root.dataset.theme] || COLORS.light;
    piles.forEach(paint);
    draw();
  }

  size();
  theme();
  next();
  new MutationObserver(theme).observe(root, { attributeFilter: ['data-theme'] });
  calm.addEventListener('change', next);
  addEventListener('resize', () => { size(); draw(); });
})();
