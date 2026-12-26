// 深淺色與中英文切換。選擇會記在瀏覽器裡；網址加 ?lang=zh 可以直接開中文版。
const root = document.documentElement;
const themeBtn = document.getElementById('theme');
const langBtn = document.getElementById('lang');
const systemDark = matchMedia('(prefers-color-scheme: dark)');

const isDark = () => root.dataset.theme === 'dark';
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const load = key => { try { return localStorage.getItem(key); } catch { return null; } };

function refresh() {
  const en = root.dataset.lang === 'en';
  const next = isDark() ? (en ? 'Switch to light' : '切換成淺色') : (en ? 'Switch to dark' : '切換成深色');
  root.lang = en ? 'en' : 'zh-Hant';
  themeBtn.title = next;
  themeBtn.setAttribute('aria-label', next);
  langBtn.textContent = en ? '中文' : 'EN';
}

themeBtn.addEventListener('click', () => {
  root.dataset.theme = isDark() ? 'light' : 'dark';
  save('site-theme', root.dataset.theme);
  refresh();
});
langBtn.addEventListener('click', () => {
  root.dataset.lang = root.dataset.lang === 'en' ? 'zh' : 'en';
  save('site-lang', root.dataset.lang);
  history.replaceState(null, '', location.pathname + location.hash);   // 拿掉 ?lang=，重新整理才不會被改回去
  refresh();
});
systemDark.addEventListener('change', () => {   // 沒有自己選過的人，跟著系統的深淺色走
  if (load('site-theme')) return;
  root.dataset.theme = systemDark.matches ? 'dark' : 'light';
  refresh();
});
refresh();

// 「其他參賽」後面的數字自己算，增減競賽時會跟著變
document.querySelectorAll('.rest').forEach(rest => rest.querySelector('b').append(` ${rest.querySelectorAll('li').length}`));

// 中文沒有空格，瀏覽器會斷在詞的中間。先把名稱切成詞，中間放 <wbr>，只在詞和詞之間換行
if (window.Intl && Intl.Segmenter) {
  const words = new Intl.Segmenter('zh-Hant', { granularity: 'word' });
  document.querySelectorAll('.awards li > span > [lang="zh-Hant"], summary [lang="zh-Hant"], dd [lang="zh-Hant"]').forEach(el => {
    el.classList.add('words');
    [...el.childNodes].filter(n => n.nodeType === Node.TEXT_NODE).forEach(node => {
      const parts = [];
      let last = false;
      for (const { segment, isWordLike } of words.segment(node.data)) {
        const word = isWordLike && segment.length > 1;   // 單一個字常常是切太碎（大賽、黑客松），不在它旁邊換行
        if (segment === '暨' || (last && word && !/^[一二三四五六七八九十]/.test(segment))) parts.push(document.createElement('wbr'));
        parts.push(segment);
        last = word;
      }
      node.replaceWith(...parts);
    });
  });
}

// 開場：大字從亂碼一個一個解回來，大約 1 秒
const mark = document.getElementById('mark');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const word = mark.textContent;
  const glyphs = c => 'il'.includes(c) ? 'il!|:' : '023456789bcdefghknopqrsuvxyz?+';   // 只用寬度差不多的字，大字才不會跳動
  const start = performance.now();
  const timer = setInterval(() => {
    const done = (performance.now() - start) / 170;   // 每 0.17 秒解開一個字
    mark.textContent = [...word].map((c, i) =>
      done > i + 1 ? c : glyphs(c)[Math.floor(Math.random() * glyphs(c).length)]).join('');
    if (done > word.length) clearInterval(timer);
  }, 45);
}
