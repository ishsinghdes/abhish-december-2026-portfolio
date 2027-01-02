/* Crisis Management only: the dominoes, the book, one alert in layers, the severity levels and the colours */
(() => {
  const { $, $$, el, calm, steps, press, swipe } = window.Case,
    { levels } = window.DATA;
  /* what crisis management is: the dominoes fall once when the page arrives, and again when During is chosen.
   On a phone the three moments are one long strip that slides sideways. */
  {
    const box = $('.fall3'),
      run = $('.run', box),
      mid = $$('svg', run)[1],
      B = $$('.when button', box),
      small = matchMedia('(max-width:999px),(max-height:599px)');
    let now = 1,
      ready = false;
    const fall = () => {
      mid.classList.remove('fell');
      void mid.getBoundingClientRect();
      mid.classList.add('fell');
    };
    const show = (i) => {
      now = i;
      press(B, i);
      run.style.transform = small.matches ? `translateX(${(-100 / 3) * i}%)` : '';
      if (i === 1 && ready) fall();
    };
    box.step = (d) => {
      if (now + d < 0 || now + d > 2) return false;
      show(now + d);
      return true;
    };
    B.forEach((b, i) => {
      b.onclick = () => show(i);
    });
    swipe($('.belt', box), (d) => box.step(d));
    show(1);
    small.addEventListener('change', () => show(now));
    B[1].addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && !small.matches && ready) fall();
    });
    new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          ready = true;
          if (now === 1) fall();
        } else if (ready) {
          ready = false;
          mid.classList.remove('fell');
        }
      },
      { threshold: 0.55 },
    ).observe(box);
  }

  /* the book: a page turns towards the middle, and slides off sideways on a phone. The first three pages are then drawn by pen. */
  {
    const book = $('.book'),
      L = $$('.bookpage', book),
      B = $$('.marks button', book),
      law = $('.law', book),
      ai = $('.ai', book),
      ask = $('.ask', ai),
      small = matchMedia('(max-width:999px),(max-height:599px)');
    let now = -1,
      seen = false;
    const draw = (i) => {
      if (i > 2 || calm.matches) return;
      const s = $(small.matches ? '.tiny' : '.big', L[i]),
        all = [...s.querySelectorAll('path,rect,ellipse,circle,text')],
        n = all.length;
      all.forEach((p, k) => {
        const o = { duration: 260, delay: 120 + (k / n) * 850, fill: 'backwards', easing: 'ease-out' };
        if (p.tagName === 'path' && p.getAttribute('fill') === 'none' && !p.hasAttribute('stroke-dasharray')) {
          p.setAttribute('pathLength', 1);
          p.animate(
            [
              { strokeDasharray: '1 1', strokeDashoffset: 1 },
              { strokeDasharray: '1 1', strokeDashoffset: 0 },
            ],
            o,
          );
        } else p.animate([{ opacity: 0 }, {}], o);
      });
    };
    const show = (i) => {
      if (i === now) return;
      const a = L[now],
        b = L[i],
        back = i < now,
        first = now < 0;
      now = i;
      press(B, i);
      L.forEach((l) => {
        l.classList.toggle('on', l === b);
        l.classList.remove('turn');
        l.getAnimations().forEach((x) => x.cancel());
      });
      if (first) return;
      const m = back ? b : a,
        off = small.matches ? 'translateX(-104%) rotate(-4deg)' : 'rotateY(-92deg)';
      m.classList.add('turn');
      m.animate(back ? [{ transform: off }, { transform: 'none' }] : [{ transform: 'none' }, { transform: off }], {
        duration: calm.matches ? 1 : small.matches ? 380 : 560,
        easing: back ? 'cubic-bezier(.2,.7,.3,1)' : 'cubic-bezier(.5,.05,.6,1)',
      }).finished.then(
        () => m.classList.remove('turn'),
        () => {},
      );
      draw(i);
    };
    book.step = (d) => {
      if (now + d < 0 || now + d >= L.length) return false;
      show(now + d);
      return true;
    };
    B.forEach((b, i) => {
      b.onclick = () => show(i);
      b.addEventListener('keydown', (e) => {
        const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (d) {
          e.preventDefault();
          e.stopPropagation();
          if (book.step(d)) B[now].focus();
        }
      });
    });
    swipe($('.leaves', book), (d) => book.step(d));
    show(0);
    const open = (box, btn, cls, v) => {
        box.classList.toggle(cls, v);
        btn.setAttribute('aria-expanded', v);
      },
      full = $('.open8', law);
    ask.onclick = () => {
      open(law, full, 'wide8', false);
      open(ai, ask, 'yes', !ai.classList.contains('yes'));
    };
    full.onclick = () => {
      if (small.matches) {
        open(ai, ask, 'yes', false);
        open(law, full, 'wide8', !law.classList.contains('wide8'));
      }
    };
    document.addEventListener('pointerdown', (e) => {
      if (small.matches && !law.contains(e.target)) {
        open(ai, ask, 'yes', false);
        open(law, full, 'wide8', false);
      }
    });
    new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !seen) {
          seen = true;
          draw(now);
        }
      },
      { threshold: 0.4 },
    ).observe(book);
  }

  /* one alert, layer by layer */
  {
    const v = $('.built'),
      s = $('.scene', v);
    s.dataset.at = 0;
    v.addEventListener('show', (e) => (s.dataset.at = e.detail));
  }

  /* seven levels on one slider */
  {
    const box = $('.levels'),
      r = $('input', box),
      mood = $('.mood', box),
      ends = $('.ends', box),
      dd = $$('dd', mood),
      news = $('.news', mood);
    let first = true;
    const B = levels.map((l, i) => {
      const b = el('button', '<i style="background:' + l.b + '"></i><span>' + l.name + '</span>');
      b.tabIndex = -1;
      b.onclick = () => f(i);
      ends.append(b);
      return b;
    });
    const f = steps(box, levels.length, (i) => {
      const l = levels[i];
      r.value = i;
      r.setAttribute('aria-valuetext', l.name);
      mood.style.setProperty('--b', l.b);
      mood.style.setProperty('--f', l.f);
      press(B, i);
      $('span', news).textContent = l.cat;
      $('b', news).textContent = l.title;
      $('em', news).textContent = l.name;
      $('time', news).textContent = l.when;
      dd[0].textContent = l.use;
      dd[1].textContent = l.do;
      if (!first && !calm.matches)
        [$('b', news), $('em', news), ...dd].forEach((n, k) =>
          n.animate(
            [
              { opacity: 0, translate: '0 7px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 300, delay: k * 30, fill: 'backwards', easing: 'ease-out' },
          ),
        );
      first = false;
    });
    r.oninput = () => {
      box.classList.add('used');
      f(+r.value);
    };
  }

  /* severity colours on a phone: tap a level, or slide a thumb down the list, and it opens */
  {
    const ramp = $('.ramp'),
      rows = $$('p', ramp),
      open = (i) =>
        rows.forEach((p, n) => {
          p.classList.toggle('on', n === i);
          p.setAttribute('aria-expanded', n === i);
        });
    rows.forEach((p, i) => {
      p.tabIndex = 0;
      p.setAttribute('role', 'button');
      p.onfocus = () => open(i);
    });
    const at = (e) => {
      const i = rows.indexOf(document.elementFromPoint(e.clientX, e.clientY)?.closest('.ramp p'));
      if (i >= 0) open(i);
    };
    ramp.addEventListener('pointerdown', at);
    ramp.addEventListener('pointermove', (e) => e.pointerType !== 'mouse' && at(e));
    open(0);
  }

  /* the library, and the states for when something fails */
  {
    const B = $$('.seg button'),
      lib = $('#parts .demo'),
      bad = $('.next2');
    B.forEach(
      (b, i) =>
        (b.onclick = () => {
          press(B, i);
          [lib, bad].forEach((n, k) => {
            n.classList.toggle('away', k !== i);
            n.inert = k !== i;
          });
        }),
    );
  }

  $$('.swatches button').forEach(
    (b) =>
      (b.onclick = async () => {
        $$('.swatches .on').forEach((o) => o !== b && o.classList.remove('on'));
        if (matchMedia('(hover:none)').matches) b.classList.toggle('on');
        const s = $('span', b),
          x = b.dataset.hex;
        try {
          await navigator.clipboard.writeText(x);
          s.textContent = 'Copied';
          setTimeout(() => (s.textContent = x), 1200);
        } catch {}
      }),
  );
})();
