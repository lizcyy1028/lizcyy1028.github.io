// 跑馬燈：做成 LED 看板。
// 不想要的時候，把 index.html 裡 class="led" 的按鈕，和最後面那行 <script src="led.js"></script> 刪掉就好。
(() => {
  /* ---------- 內容：要改就改這裡 ----------
     每一句前後用 ` 包起來，最後面加逗號。三種寫法都可以：
       `一句話`,
       `標籤｜一句話`,
       [`標籤｜一句話`, `Label｜English`],   （網頁切到英文時跑後面那句，沒寫就跑中文）
     複製文可以整篇貼進來，有換行也沒關係。 */

  const LINES = [
    `好那今天呢 風光明媚風和日麗
     因為我以前在唸書的時候我常常覺得很奇怪就是我到學校然後看他們吃什麼早餐都是吃一份蛋餅配一杯奶茶或是一個漢堡配一杯奶茶
     或是一份蘿蔔糕配一杯奶茶每次吃完都說啊我吃飽了我心裡就想說這真的可以吃飽?因為你知道我通常早餐我都點3份可能
     3個
     我想說這樣就能吃飽?一定是唬人的嘛我才想到說大家都是要面子的沒有沒有我都帶好幾份去吃那是你嘛你不要臉嘛我說正常的我就想說不行
     我們一定要做個企劃就是有一天要讓自己的胃滿足 大滿足所以今天的企劃就是 早餐吃到飽
     早餐吃到飽(笑不錯吧 我覺得這活動很有意義阿然後我們今天比的是吃最貴的 你早餐加加加加加
     最後結算起來最貴的就贏了痾贏了有什麼獎勵輸的人要買單好啦那我們走吧
     出發吧(招牌蹦蛙跳)那現在來到這個早餐店 我跟各位講我一般來說怎麼吃早餐
     我一定會點一份這個巧克力薄片 蛋餅我也會點一份通常都是火腿
     培根跟九層塔這三個選一個我都會點鐵板麵就是到哪裡我都會點他的鐵板麵可能還會點一份雞塊
     漢堡我都點香雞堡 因為香雞堡比較便宜有的時候也會點鮮蝦堡 我今天就多點一個套餐
     因為他套餐有附飲料 我還沒有算啦不過我一般來說都點兩百塊左右我看一下
     185元差不多好換你的那我一般吃早餐我比較傾向蛋餅類 所以我一般會點兩個蛋餅加一份麵類
     鐵板麵什麼的
     然後我會點大概兩杯以上的飲料差不多我一般就吃這樣所以你也是鐵板麵跟蛋餅類的好啦那就幫我們送過去吧那我問你們兩位
     你們覺得大概今天 你們大概會吃多少錢 你有沒有信心五百塊一定可以阿*4
     我每次買早餐回去都買兩百多然後003就說 你怎麼吃這麼多然後我吃完的時候還是很餓
     我昨天才通了我的腸胃 我還不太確定我等一下執行特別戰術所以我今天有點那個
     俗稱的那個大冰奶等下就一邊吃吃一吃就去廁所 大冰奶
     哦謝謝妳怎麼有四杯你點兩杯我點一杯你點三杯哦來了 謝謝可以可以我是鮪魚跟培根那是培根吧 這培根
     有筷子阿大哥又沒差我手很乾淨不爽不要吃阿 你們不要不小心心吃錯喔 吃錯算對方的這是你的吧這我的
     我要開動了 香雞堡 香雞堡現做的好燙喔 先吃薄片 欸你吃好多麵包喔好抖喔還好吧我的是培根蛋餅
     鮪魚蛋餅兩個荷包蛋兩杯大冰奶
     可樂其實我對我今天的戰力沒什麼把握因為我已經很久沒吃早餐了蘿蔔糕你的這個是培根蛋餅喔
     雞絲麵湯要喝完才算數
     行阿我很愛喝湯的人啊是不是想要再來一杯了看你的臉就是想再來一杯我想要再一杯大杯的這樣大概飽度是多少
     我還沒感覺 我覺得他比危險30到50中間吧 他這片蘿蔔糕很危險啊
     我可以喝你一口湯嗎好燙好燙好燙 貓舌頭還敢喝湯啊阿心得分享一下吃到現在感覺怎麼樣
     我好想喝他的湯喔現在知道誰才是早餐店的霸主了開場就三杯了懂點懂點哪有什麼戰術阿飽得要死飽得要死飽得要死出現了嗆他啦飽得要死我也沒什麼好嗆的我的還有這麼多欸
     第二輪戰術就是再把我的飲料補足等一下我發現他這樣鑽漏洞欸 他只點喝的這樣鑽漏洞欸
     那我直接不來吃 我就直接來喝就好啦那麼小杯威力可以幫我吃掉蛋餅嗎 吃掉蛋餅
     怎樣你要找代打是不是不是我是說只要吃掉蛋餅 國動現在就是他宣布蛋餅不是他喜歡的類型
     所以他想要skip掉那這盤我們就不算數 第二輪來了 還有五杯那個奶茶
     奶茶堆積戰術阿怎樣不是就昨天晚上有那個有一個那個嚴重腹潟又在找理由了嚴重腹瀉
     理由伯吃下去的時候我覺得理由伯來了來了我已經快吐了
     我今天也滿有機會的(嘆氣)現在驗證一下他剛剛講的一句話是說他要不就是沒有飽要不然就是一下就飽來一下就飽出現了薯餅
     蛋餅 我覺得如果我也吃我可以吃比你們還多不要嘴了啦
     我現在可以點了嗎還是要等下一輪點一個那個宮保雞丁鐵板麵 痛苦臉出現了可以滑手機嗎
     這一滑就向西囉就不會再回來囉 這份給你吃所以目前統神的這個火腿蛋餅要劃掉了
     上菜了宮保雞丁的鐵板麵 後加點 我可以我要加點那個泰國蝦檸檬魚 月亮蝦餅 我有點想轟炸了
     我還沒吃就想轟炸好啦 國動現在已經到十五分了
     我們在這家店也大概待了一小時了你還吃的下嗎可以阿那你趕快吃啊已經到時間了
     到點啦在你剛剛排泄的時候已經到點啦 我們是幫你暫停這五分鐘阿這證明了大冰奶的威力不同凡響
     好想再衝刺一趟哦
     再吃下去小心中風阿趁順家去拿菜單的期間你們兩個大概預估一下吃多少錢我大概就400多啊400吧
     我發現我好像還沒400應該300而已沒有應該也300多吧是嗎好那我要告訴兩位的成績了其實真的差了很少很少很少
     統神的尾數最尾數的數字是8 對因為我有一個蛋餅
     國動最尾數的是5頭一定都3阿2開頭國動你那麼爛喔2開頭而已喔那你一定也2開頭
     阿所以是2X5跟2X8 你覺得誰會比較高 統神總共吃的金額是268塊
     國動總共吃的金額是295塊
     欸你們兩個竟然只有超只剛好超過500多而已今天的量大概是多一碗麵差不多我看我覺得我不可能吃這麼少我不信
     好我們現在這邊再公布一次
     今天這個早餐店的早餐店大胃王的冠軍是我們的國動好...好想再去上廁所以早餐店來說吃兩百多真的很多不用再算了啦老闆檢查完了沒老闆剛剛發現到那個訣竅了我飲料總共只點3杯他點了6杯噢?這次也算是圓了一個夢阿讓我知道我的底線
     其實差不多啦200多差不多啦好啦那我們這集就跟眾多的蒼蠅一起跟大家說拜拜啦好就到這邊結束了拜拜
     噢好多蒼蠅噢受不了 跟你們講個小故事就是我去買早餐的時候大概都買200多嘛200左右
     然後老闆都會...老闆給我.都會給我三雙筷子說安餒五告嘸
     我說五告五告五告他不知道我是一個人一個人要把它吃完是不是好那我們先回去嗯好拜拜
     我發現我這樣滿飽的`,
  ];

  const SPEED = 40;   // 一秒往左跑幾顆燈，數字越大越快
  const ROWS = 17;    // 看板有幾排燈，一個中文字高 11 顆
  const SMALL = '12px "Cubic 11 Page", "Cubic 11", monospace', FULL = '12px "Cubic 11", monospace';   // 小字型只裝網頁用到的字，完整字型什麼字都有
  const PANEL = '15 11 17', OFF = '#241d29';
  const TEXT = '#f3e6cc', LABELS = ['#f7c234', '#ee5a35', '#2fa7b0', '#cfd3da', '#ee8524'];   // 內容的顏色、標籤輪流用的顏色

  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');   // 系統設了「減少動態效果」的人，看到的是不會動的看板

  let font = SMALL;

  // 標籤（有寫才有）、內容
  const parts = lines => lines.flatMap((line, i) => {
    const [zh, en = zh] = [line].flat(), color = LABELS[i % LABELS.length];
    const [, label, text] = (root.dataset.lang === 'en' ? en : zh).trim().replace(/\s+/g, ' ').match(/^(?:(.{1,30}?) ?[｜|] ?)?(.*)$/);
    return [...(label ? [{ text: label, color, box: true, after: 7 }] : []), { text, color: TEXT, after: 40 }];
  });

  // 把內容排成一長條，一個像素就是一顆燈。複製文可能很長，所以切成一段一段，不然有些瀏覽器會畫不出來
  const PIECE = 2048;
  function strip(parts) {
    const ruler = document.createElement('canvas').getContext('2d'), pieces = [];
    let end = 0;
    ruler.font = font;
    parts.forEach(p => {
      const size = ruler.measureText(p.text);
      p.x = end;
      p.shift = p.box ? 3 + Math.round(size.actualBoundingBoxLeft) : 0;   // 標籤的字放在色塊正中間，左右各留 3 顆燈
      p.w = Math.round(p.box ? size.actualBoundingBoxLeft + size.actualBoundingBoxRight + 6 : size.width);
      end += p.w + p.after;
    });
    return { width: end, piece: n => pieces[n] ||= piece(parts, n * PIECE, Math.min(PIECE, end - n * PIECE)) };   // 跑到哪一段才畫哪一段，網頁打開時比較快
  }
  function piece(all, from, width) {
    const canvas = document.createElement('canvas');
    const g = canvas.getContext('2d', { willReadFrequently: true });
    const parts = all.filter(p => p.x < from + width && p.x + p.w > from);   // 只畫落在這一段裡的
    canvas.width = width;
    canvas.height = ROWS;
    g.font = font;
    parts.forEach(p => g.fillText(p.text, p.x - from + p.shift, 12));
    const img = g.getImageData(0, 0, width, ROWS), d = img.data;
    parts.forEach(p => {
      const rgb = [1, 3, 5].map(i => parseInt(p.color.slice(i, i + 2), 16)), left = p.x - from;
      for (let y = 0; y < ROWS; y++) for (let x = Math.max(0, left); x < Math.min(width, left + p.w); x++) {
        const i = (y * width + x) * 4, on = d[i + 3] > 127, emoji = on && (d[i] || d[i + 1] || d[i + 2]);   // 表情符號保留自己的顏色
        const lit = p.box && !emoji ? y > 0 && y < ROWS - 1 && !on : on;   // 標籤是整塊亮、字是暗的
        if (!emoji) [d[i], d[i + 1], d[i + 2]] = rgb;
        d[i + 3] = lit ? 255 : 0;
      }
    });
    g.putImageData(img, 0, 0);
    return canvas;
  }

  /* ---------- 看板 ---------- */
  const signs = [...document.querySelectorAll('.led')].map(el => {
    const canvas = document.createElement('canvas');
    el.prepend(canvas);
    const s = { el, canvas, g: canvas.getContext('2d'), at: 0 };
    el.addEventListener('pointerenter', e => { s.hover = e.pointerType === 'mouse'; });   // 滑鼠移上去就停下來，方便看
    el.addEventListener('pointerleave', () => { s.hover = false; wake(); });
    el.addEventListener('click', () => { s.stopped = !s.stopped; el.setAttribute('aria-pressed', s.stopped); wake(); });
    return s;
  });

  // 一顆燈的大小：電腦 3px、手機 2px，對齊螢幕真正的像素才不會糊
  function fit(s) {
    const scale = devicePixelRatio || 1;
    const dot = Math.max(2, Math.round((innerWidth <= 560 ? 2 : 3) * scale)), gap = Math.max(1, Math.round(dot * .2)), lit = dot - gap;
    const tile = paint => { const c = document.createElement('canvas'); c.width = c.height = dot; paint(c.getContext('2d')); return s.g.createPattern(c, 'repeat'); };
    const cols = Math.floor(s.el.clientWidth * scale / dot);
    if (dot === s.dot && cols === s.cols) return;   // 手機捲動時網址列會伸縮，大小沒變就不用重畫
    s.dot = dot;
    s.cols = cols;
    s.canvas.width = s.cols * dot;
    s.canvas.height = ROWS * dot;
    s.canvas.style.width = s.canvas.width / scale + 'px';
    s.canvas.style.height = s.canvas.height / scale + 'px';
    s.off = tile(t => { t.fillStyle = OFF; t.fillRect(0, 0, lit, lit); });                                             // 沒亮的燈
    // 燈和燈中間的縫。燈越小縫越淡，在一般螢幕上字才清楚
    s.gaps = tile(t => { t.fillStyle = `rgb(${PANEL} / ${dot < 5 ? '55%' : '78%'})`; t.fillRect(lit, 0, gap, dot); t.fillRect(0, lit, lit, gap); });
    draw(s);
  }

  function draw({ g, canvas, strip, dot, cols, at, off, gaps }) {
    if (!strip) return;
    const fill = style => { g.fillStyle = style; g.fillRect(0, 0, canvas.width, canvas.height); };
    fill(`rgb(${PANEL})`);
    fill(off);
    g.imageSmoothingEnabled = false;
    for (let x = 0; x < cols;) {   // 跑到最後就接回開頭
      const from = (Math.floor(at) + x) % strip.width, piece = strip.piece(Math.floor(from / PIECE)), skip = from % PIECE;
      const n = Math.min(piece.width - skip, cols - x);
      g.drawImage(piece, skip, 0, n, ROWS, x * dot, 0, n * dot, canvas.height);
      x += n;
    }
    fill(gaps);
  }

  let last = 0, id = 0;
  function tick(t) {
    const step = Math.min(.1, (t - last) / 1000) * SPEED;
    let moving = false;
    last = t;
    id = 0;
    signs.forEach(s => {
      if (!s.strip || !s.seen || s.hover || s.stopped || calm.matches) return;   // 沒捲到的看板不跑，比較省電
      const before = Math.floor(s.at);
      s.at = (s.at + step) % s.strip.width;
      if (Math.floor(s.at) !== before) draw(s);
      moving = true;
    });
    if (moving) id = requestAnimationFrame(tick);
  }
  function wake() {
    if (id) return;
    last = performance.now();
    id = requestAnimationFrame(tick);
  }

  // 用到小字型沒有的字時，瀏覽器會去下載完整字型。等它下載好、整條換成完整字型再跑，不然會先跑出看不懂的字
  const full = [...document.fonts].find(f => f.family.replace(/["']/g, '') === 'Cubic 11');
  let waiting = false, failed = false;
  function write() {
    const next = strip(parts(LINES));
    if (font === SMALL && full && full.status !== 'unloaded' && !failed) {
      if (!waiting) document.fonts.load(FULL).then(() => { font = FULL; }, () => { failed = true; }).then(() => { waiting = false; write(); });
      waiting = true;
      return;
    }
    signs.forEach(s => { s.strip = next; s.at %= next.width; draw(s); });
    wake();
  }

  const seen = new IntersectionObserver(list => { list.forEach(e => { signs.find(s => s.el === e.target).seen = e.isIntersecting; }); wake(); });
  signs.forEach(s => { fit(s); seen.observe(s.el); });
  document.fonts.load('12px "Cubic 11 Page"').then(write, write);
  document.fonts.addEventListener('loadingdone', write);   // 之後才載入的字型，再畫一次
  new MutationObserver(() => { signs.forEach(s => { s.at = 0; }); write(); }).observe(root, { attributeFilter: ['data-lang'] });
  calm.addEventListener('change', wake);
  addEventListener('resize', () => signs.forEach(fit));
})();
