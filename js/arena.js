/* ARENA only: the buyer journey line and the loan calculator */
(() => {
  const { $, $$, press, steps, swap, swipe, clamp } = window.Case;
  /* ---------- loan calculator: it works, and every note points at the part it explains ---------- */
  {
    const box = $('.apart'),
      form = $('.emi', box),
      svg = $('.leads', box),
      parts = $$('.part', form),
      notes = $$('ol>li', box),
      pins = $$('.pin', form),
      tries = $$('.tries button', box);
    const [car, down, rate, months] = ['car', 'down', 'rate', 'months'].map((id) => $('#' + id)),
      out = (id, v) => ($('#' + id).textContent = v);
    const inr = (v) => '₹' + Math.round(v).toLocaleString('en-IN'),
      plain = (v) => v.replace(/[₹,\s]/g, '');
    const emi = (p, n, r) => {
      const i = r / 1200;
      return (p * i * (1 + i) ** n) / ((1 + i) ** n - 1);
    };
    let paid = 100000; // the last down payment that made sense
    function draw() {
      const price = +car.value,
        typed = plain(down.value),
        good = /^\d*$/.test(typed),
        n = +months.value,
        r = +rate.value;
      if (good) paid = +typed;
      const loan = Math.max(0, price - paid),
        month = loan ? emi(loan, n, r) : 0,
        cost = loan ? month * n - loan : 0;
      down.setAttribute('aria-invalid', !good || paid > price);
      out(
        'oops',
        !good
          ? 'Numbers only, like 1,00,000. I kept your last amount.'
          : paid > price
            ? 'That’s more than the car costs. No loan needed.'
            : paid === price
              ? 'Paid in full. No loan needed.'
              : !paid
                ? 'That’s fine. The loan covers the full price.'
                : '',
      );
      out('price', inr(price));
      out('loan', inr(loan));
      out('rv', r + '%');
      out('mv', n + ' months');
      out('emi', inr(month));
      out('over', n + ' months');
      out('cost', inr(cost));
      for (const x of [rate, months]) x.style.setProperty('--at', (x.value - x.min) / (x.max - x.min));
      const [a, b] = $$('.split5 i', form);
      a.style.flexGrow = loan || 1;
      b.style.flexGrow = cost;
      tries.forEach((b) => b.setAttribute('aria-pressed', b.dataset.try === down.value || plain(b.dataset.try) === typed));
    }
    const tidy = () => {
      const v = plain(down.value);
      if (/^\d+$/.test(v)) down.value = (+v).toLocaleString('en-IN');
    };
    form.onsubmit = (e) => e.preventDefault();
    form.oninput = draw;
    down.onblur = tidy;
    tries.forEach(
      (b) =>
        (b.onclick = () => {
          paid = 100000;
          down.value = b.getAttribute('aria-pressed') === 'true' ? '1,00,000' : b.dataset.try;
          tidy();
          draw();
        }),
    );
    draw();

    /* on a phone one note is open at a time; on a computer they all are, and the one you touch lights up */
    const go = steps(box, notes.length, (i) => {
      [notes, parts].forEach((L) => L.forEach((x, n) => x.classList.toggle('on', n === i)));
      press(pins, i);
    });
    pins.forEach((b, i) => (b.onclick = () => go(i)));
    parts.forEach((x, i) => {
      x.addEventListener('pointerdown', () => go(i));
      x.addEventListener('focusin', () => go(i));
    });
    swipe($('ol', box), (d) => box.step(d));
    const lit = (i) =>
      [notes, parts, [...svg.children]].forEach((L) =>
        L.forEach((x, n) => {
          x.classList.toggle('lit', n === i);
          x.classList.toggle('dim', i >= 0 && n !== i);
        }),
      );
    for (const L of [notes, parts])
      L.forEach((x, i) => {
        x.addEventListener('mouseenter', () => lit(i));
        x.addEventListener('mouseleave', () => lit(-1));
      });

    /* each note sits level with its part, unless the note above needs the room; then the line takes a step */
    function lay() {
      const o = box.getBoundingClientRect(),
        z = o.width / box.offsetWidth;
      if (!z || getComputedStyle(svg).display === 'none') {
        notes.forEach((x) => (x.style.top = ''));
        return;
      }
      const at = (x) => {
          const r = x.getBoundingClientRect();
          return { l: (r.left - o.left) / z, r: (r.right - o.left) / z, t: (r.top - o.top) / z, h: r.height / z };
        },
        H = box.offsetHeight,
        goal = parts.map((p) => {
          const r = at(p);
          return r.t + r.h / 2;
        }),
        top = [],
        ink = 13;
      for (const side of ['l', 'r']) {
        const G = notes.map((x, i) => i).filter((i) => notes[i].classList.contains(side));
        let y = -1e4;
        G.forEach((i) => {
          top[i] = y = Math.max(0, goal[i] - ink, y);
          y += notes[i].offsetHeight + 16;
        });
        let end = H;
        [...G].reverse().forEach((i) => {
          top[i] = Math.max(0, Math.min(top[i], end - notes[i].offsetHeight));
          end = top[i] - 16;
        });
      }
      notes.forEach((x, i) => (x.style.top = top[i] + 'px'));
      svg.setAttribute('viewBox', `0 0 ${box.offsetWidth} ${H}`);
      const f = at(form);
      svg.innerHTML = notes
        .map((x, i) => {
          const left = x.classList.contains('l'),
            s = at($('span', x)),
            c = at($('i', x)),
            y0 = top[i] + ink,
            x0 = left ? s.r + 12 : c.l - 10,
            x1 = left ? f.l : f.r,
            y1 = Math.abs(goal[i] - y0) < 9 ? y0 : goal[i],
            mid = x1 + (left ? -20 : 20);
          return `<g><path d="M${x0} ${y0}H${mid}V${y1}H${x1}"/><circle cx="${x1}" cy="${y1}" r="5"/></g>`;
        })
        .join('');
    }
    new ResizeObserver(lay).observe(box);
    document.fonts?.ready.then(lay);
  }

  /* ---------- what buyers said: arrows, dots or a swipe ---------- */
  {
    const box = $('.talks'),
      reel = $('.reel', box),
      T = [...reel.children],
      dots = $$('.dots8 button', box),
      [prev, next] = $$('.arr', box);
    const go = steps(box, T.length, (i) => {
      reel.style.transform = `translateX(${-100 * i}%)`;
      T.forEach((q, n) => (q.inert = n !== i));
      press(dots, i);
      prev.disabled = !i;
      next.disabled = i === T.length - 1;
    });
    dots.forEach((b, i) => (b.onclick = () => go(i)));
    prev.onclick = () => box.step(-1);
    next.onclick = () => box.step(1);
    swipe($('.window8', box), (d) => box.step(d));
  }

  /* ---------- buyer journey: click a stop, drag along the line, or swipe the answers ---------- */
  const metro = $('.metro'),
    frame = $('.frame', metro),
    sets = $$('.sets dl', metro),
    track = $('.track', metro),
    stops = $$('button', track),
    last = stops.length - 1;
  let at = 0,
    dragging = false;
  const show = steps(metro, stops.length, (i) => {
    at = i;
    press(stops, i);
    track.style.setProperty('--fill', (i / last) * 100 + '%');
    stops.forEach((b, n) => {
      b.classList.toggle('on', n === i);
      b.classList.toggle('past', n < i);
    });
    swap(frame, i);
    sets.forEach((d, n) => d.classList.toggle('on', n === i));
    $$('.answers p', metro).forEach((p) => $$('b', p).forEach((b, n) => b.classList.toggle('on', n === i)));
  });
  stops.forEach((b, i) => b.addEventListener('click', () => show(i)));
  const near = (e) => {
    const r = track.getBoundingClientRect(),
      i = Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * last);
    if (i !== at) show(i);
  };
  track.addEventListener('pointerdown', (e) => {
    dragging = true;
    near(e);
  });
  addEventListener('pointermove', (e) => {
    if (dragging) near(e);
  });
  for (const ev of ['pointerup', 'pointercancel']) addEventListener(ev, () => (dragging = false));
  for (const part of ['.answers', '.way']) swipe($(part, metro), (d) => metro.step(d));
  /* a link from another page can open one stop, and one of its pictures: journey/stop/picture */
  $$('[data-go^="journey/"]').forEach((b) =>
    b.addEventListener('click', () => {
      const [, i, n] = b.dataset.go.split('/');
      show(+i);
      $$('.which button', $$('.duo', frame)[+i])[+n]?.click();
    }),
  );
})();
