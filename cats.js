// 小貓的互動：點一下會跳起來、冒小東西、講一句話。
(() => {
  // 台詞改這裡就好，一行一句：[中文, 英文]。要加幾句都可以，會輪流講
  const SAY = {
    runner: [
      ['等等 我喘一下', 'Wait, catching my breath'],
      ['我只是毛比較澎', 'I am not fat, just fluffy'],
      ['你跑得贏我嗎', 'Race you'],
    ],
    'pet-1': [
      ['螺絲怎麼多一顆', 'Why is there a spare screw'],
      ['先重開機試試看', 'Try turning it off and on'],
      ['馬達修好了 喵', 'Motor fixed, meow'],
    ],
    'pet-2': [
      ['金牌好重', 'Gold is heavy'],
      ['可以換成罐罐嗎', 'Can I trade it for treats'],
      ['下一面在哪裡', 'Where is the next one'],
    ],
    'pet-3': [
      ['在我電腦上可以跑', 'It works on my machine'],
      ['這個 bug 不是我寫的', 'That bug is not mine'],
      ['再五分鐘就好', 'Five more minutes'],
    ],
    'pet-4': [
      ['我有證照 喵', 'I am certified, meow'],
      ['帽子有點緊', 'This hat is a bit tight'],
      ['學費用罐罐付', 'I paid tuition in treats'],
    ],
    nap: [['好啦 帶你上去', 'Fine, going up']],
  };
  const HINT = ['點我看看', 'Click me'];                                       // 第一次滑到專案時，工程貓會先講這句
  const GIFT = { runner: 5, 'pet-1': 1, 'pet-2': 2, 'pet-3': 3, 'pet-4': 4, nap: 0 };   // bits.png 的第幾格，0 是愛心

  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const pick = pair => pair[document.documentElement.dataset.lang === 'en' ? 1 : 0];
  const spot = cat => cat.closest('.perch, footer');

  function talk(cat, text) {
    const box = spot(cat);
    box.querySelector('.say')?.remove();
    const say = document.createElement('span');
    say.className = 'say';
    say.setAttribute('aria-hidden', 'true');
    say.textContent = text;
    box.append(say);
    const b = box.getBoundingClientRect(), c = cat.getBoundingClientRect();
    const mid = c.left + c.width / 2 - b.left;
    const left = Math.max(2, Math.min(b.width - say.offsetWidth - 2, mid - say.offsetWidth / 2));   // 不要超出左右邊
    say.style.left = Math.round(left) + 'px';
    say.style.bottom = Math.round(b.bottom - c.top + 10) + 'px';
    say.style.setProperty('--tip', Math.round(mid - left) + 'px');
    setTimeout(() => say.remove(), 2400);
  }

  function pop(cat, gift) {
    const box = spot(cat), b = box.getBoundingClientRect(), c = cat.getBoundingClientRect();
    const room = document.documentElement.clientWidth - (c.left + c.width / 2) - 16;     // 右邊還剩多少，不要彈出畫面
    [[0, -84], [gift, -62], [0, -44], [gift, 44], [0, 68]].forEach(([kind, x], i) => {   // 往兩邊彈，中間留給對話框
      const bit = document.createElement('i');
      bit.className = 'bit';
      bit.style.left = Math.round(c.left + c.width / 2 - b.left - 11) + 'px';
      bit.style.bottom = Math.round(b.bottom - c.top - 40) + 'px';
      bit.style.backgroundPositionX = kind * -22 + 'px';
      bit.style.setProperty('--x', Math.round(Math.min(room, x + Math.random() * 12 - 6)) + 'px');
      bit.style.setProperty('--y', Math.round(-6 - Math.random() * 22) + 'px');
      bit.style.animationDelay = i % 2 * .08 + 's';
      bit.addEventListener('animationend', () => bit.remove());
      box.append(bit);
    });
  }

  const turn = {}, timer = {};
  Object.keys(SAY).forEach(name => {
    const cat = document.querySelector('.' + name);
    if (!cat) return;
    cat.addEventListener('click', e => {
      e.preventDefault();
      const n = turn[name] = (turn[name] ?? -1) + 1;
      talk(cat, pick(SAY[name][n % SAY[name].length]));
      cat.classList.remove('hop');
      void cat.offsetWidth;                                                     // 連續點的時候，動畫才會重來
      cat.classList.add('hop');
      if (!calm.matches) pop(cat, GIFT[name]);
      clearTimeout(timer[name]);
      timer[name] = setTimeout(() => cat.classList.remove('hop'), name === 'nap' ? 1600 : name === 'runner' ? 2200 : 500);
      if (name === 'nap') setTimeout(() => scrollTo({ top: 0 }), calm.matches ? 0 : 800);   // 先醒來，再帶你回最上面
    });
  });

  // 第一次看到工程貓時，提示一下牠可以點
  const first = document.querySelector('.pet-1');
  const seen = () => { try { return sessionStorage.getItem('cat-hint'); } catch { return 'x'; } };
  if (first && !seen()) new IntersectionObserver((list, io) => {
    if (!list[0].isIntersecting) return;
    io.disconnect();
    try { sessionStorage.setItem('cat-hint', '1'); } catch {}
    setTimeout(() => talk(first, pick(HINT)), 500);
  }, { threshold: 1, rootMargin: '-15% 0px' }).observe(first);
})();
