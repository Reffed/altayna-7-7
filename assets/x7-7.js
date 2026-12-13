/* 7.7 «Тайна»: вход через туман. Ночь в тумане → «АЛТАЙНА» = Алтай + тайна → туман расходится → сайт сам нажимает «День».
   Играет один раз за визит (sessionStorage), только на главной; ?intro — показать ещё раз */
(() => {
  const html = document.documentElement;
  if (!html.classList.contains('intro')) return;
  const FOG = [ // картинка, где лежит, куда уходит, размытие, «дыхание»
    [0, '-60vw', '-40vh', '-70vw', '-20vh', 8, 11], [1, '-10vw', '-60vh', '20vw', '-70vh', 6, 9],
    [2, '-40vw', '-20vh', '80vw', '10vh', 10, 13], [0, '-70vw', '-10vh', '-90vw', '40vh', 5, 8],
    [1, '-30vw', '-50vh', '-20vw', '80vh', 7, 12], [2, '-50vw', '-35vh', '60vw', '-40vh', 12, 10],
    [0, '-20vw', '-30vh', '70vw', '60vh', 9, 14],
  ];
  let done = false, timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));

  function build() {
    const f = document.createElement('div'); f.className = 'x77-fog'; f.setAttribute('aria-hidden', 'true');
    f.innerHTML = '<div class="veil"></div>' + FOG.map(([im, x, y, dx, dy, bl, t]) =>
      `<b style="--x:${x};--y:${y};--o:${(.45 + Math.random() * .3).toFixed(2)};--dx:${dx};--dy:${dy};--bl:${bl}px;--t:${t}s"><i style="background-image:url(img/fog${im}.webp)"></i></b>`).join('') +
      '<div class="x77-word"><div class="x77-name">' + [...'АЛТАЙНА'].map(c => `<span>${c}</span>`).join('') +
      '<i class="x77-br top"><em>Алтай</em></i><i class="x77-br bot"><em>тайна</em></i></div>' +
      '<p class="x77-cap">Горы хранят свою тайну</p></div><button class="x77-skip" type="button">Пропустить ›</button>';
    document.body.appendChild(f);
    html.classList.add('x77-ready');
    return f;
  }

  function brackets(f) {
    const name = f.querySelector('.x77-name'), sp = [...name.querySelectorAll('span')];
    const R = name.getBoundingClientRect(), r = i => sp[i].getBoundingClientRect();
    const place = (el, a, b) => { el.style.left = (r(a).left - R.left) + 'px'; el.style.width = (r(b).right - r(a).left) + 'px'; };
    place(f.querySelector('.top'), 0, 4);   // А Л Т А Й
    place(f.querySelector('.bot'), 2, 6);   //     Т А Й Н А
  }

  function finish(f, fast) {
    if (done) return; done = true; timers.forEach(clearTimeout);
    f.classList.add('go');
    try { sessionStorage.setItem('alt77_intro', '1'); } catch (e) {}
    setTimeout(() => html.classList.remove('intro'), fast ? 200 : 700);   // первый экран проявляется
    setTimeout(() => f.remove(), fast ? 2600 : 3600);
    // ночь видна пару секунд — потом сайт сам «нажимает» кнопку «День»
    setTimeout(() => {
      const btn = document.querySelector('.mode-btn'); if (!btn || html.classList.contains('day')) return;
      btn.classList.add('x77-hint');
      setTimeout(() => { btn.classList.remove('x77-hint'); btn.click(); }, 700);
    }, fast ? 2200 : 3800);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const f = build();
    requestAnimationFrame(() => { brackets(f); requestAnimationFrame(() => f.classList.add('s1')); });
    document.fonts?.ready.then(() => brackets(f));
    at(1300, () => f.classList.add('s2'));   // скобки «Алтай» / «тайна»
    at(2300, () => f.classList.add('s3'));   // «Горы хранят свою тайну»
    at(3500, () => finish(f));               // туман расходится (~4–5 с всего)
    const skip = () => finish(f, true);
    f.addEventListener('click', skip);
    addEventListener('keydown', skip, { once: true });
    addEventListener('wheel', skip, { once: true, passive: true });
    addEventListener('touchmove', skip, { once: true, passive: true });
    addEventListener('resize', () => brackets(f));
  });
})();
