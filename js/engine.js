/* Shared behaviour of every project page: paging, the dial, progress, back, links and the common widgets.
   Project scripts get these helpers through window.Case. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const wide = matchMedia('(min-width:1000px) and (min-height:600px)');
  const calm = matchMedia('(prefers-reduced-motion:reduce)');
  const css = getComputedStyle(document.documentElement);
  const ACCENT = css.getPropertyValue('--accent').trim(),
    MAIN = css.getPropertyValue('--main').trim();
  const id = document.documentElement.dataset.project;
  const inSite = window.parent !== window;
  const tell = (msg) => window.parent.postMessage({ portfolio: 1, ...msg }, '*');

  /* ---------- pictures and clips load two pages ahead, not all at once ---------- */
  const wake = (p) => {
    if (p.awake) return;
    p.awake = true;
    $$('img[loading=lazy]', p).forEach((i) => (i.loading = 'eager'));
    $$('video', p).forEach((v) => {
      if (v.dataset.poster) v.poster = v.dataset.poster;
      v.preload = 'metadata';
    });
  };

  /* ---------- pages ---------- */
  const main = $('main'),
    P = $$('.panel'),
    last = P.length - 1;
  const LIGHT = P.map((p) => p.matches('.lite,.pop')),
    POP = P.map((p) => p.matches('.pop'));
  let at = 0,
    anim = 0,
    pos = 0,
    raw = 0,
    drag = null,
    frame = 0,
    said = -1,
    settle,
    busy = 0;

  const axis = () => (wide.matches ? 'scrollLeft' : 'scrollTop');
  const start = (i) => (wide.matches ? i * main.clientWidth : P[i].offsetTop);
  const read = () => {
    const y = main[axis()];
    if (!wide.matches && y >= main.scrollHeight - main.clientHeight - 2) return last;
    let i = 0;
    while (i < last && start(i + 1) <= y + 0.5) i++;
    return i >= last ? last : clamp(i + (y - start(i)) / (start(i + 1) - start(i)), 0, last);
  };
  /* native snapping is paused while the page is moved by hand or by the dial */
  const snap = (on) => (main.style.scrollSnapType = on ? '' : 'none');
  const place = (p) => {
    snap(false);
    p = clamp(p, 0, last);
    const i = Math.min(last - 1, Math.floor(p));
    main[axis()] = start(i) + (start(i + 1) - start(i)) * (p - i);
  };
  function glide(to, ms = 1000, out) {
    cancelAnimationFrame(anim);
    snap(false);
    const k = axis(),
      a = main[k],
      d = to - a,
      t0 = performance.now();
    const end = () => {
      main[k] = to;
      anim = 0;
      if (!drag) snap(true);
    };
    if (calm.matches || Math.abs(d) < 1) return end();
    const f = (t) => {
      const x = clamp((t - t0) / ms, 0, 1),
        e = out ? 1 - (1 - x) ** 3.4 : x < 0.5 ? 8 * x ** 4 : 1 - (-2 * x + 2) ** 4 / 2;
      main[k] = a + d * e;
      if (x < 1) anim = requestAnimationFrame(f);
      else end();
    };
    anim = requestAnimationFrame(f);
  }
  function go(i, ms, out) {
    i = clamp(typeof i === 'string' ? P.indexOf($('#' + i)) : i, 0, last);
    at = i;
    wake(P[i]);
    P[i].classList.add('seen');
    glide(start(i), ms, out);
  }

  /* ---------- the dial and the progress bar read their position from the scroll ---------- */
  const dial = $('.dial'),
    canvas = $('canvas', dial),
    bar = $('.bar i');
  dial.setAttribute('aria-valuemax', last + 1);
  const icons = P.map((p) => {
    const i = document.createElement('i');
    i.className = 'ic';
    i.textContent = p.dataset.icon;
    i.setAttribute('aria-hidden', 'true');
    dial.append(i);
    return i;
  });
  icons[last].className = 'spot';
  icons[last].textContent = ''; // green where the work is live, otherwise the project's own colour
  const redraw = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const shape = () => {
    const tall = !wide.matches,
      w = dial.clientWidth,
      h = dial.clientHeight,
      L = tall ? h : w;
    return { tall, w, h, L, T: tall ? w : h, R: L / 2 - 9, step: tall ? 0.44 : 0.4, band: tall ? 36 : 44 };
  };
  /* The first page stands on its own, then the dial spins up in its own place as the page moves. On a computer it stays
   to the end, where a blinking dot marks the last page. On a phone it spins away again. The two corner buttons gain a circle with it. */
  let cover = null;
  const root = document.documentElement,
    ease = (v) => v * v * (3 - 2 * v);
  function stage() {
    const come = ease(clamp(pos / 0.92, 0, 1)),
      stay = wide.matches ? 1 : ease(clamp((last - pos) / 0.92, 0, 1)),
      there = Math.min(come, stay);
    dial.style.opacity = clamp(there * 1.6, 0, 1);
    dial.style.visibility = there < 0.01 ? 'hidden' : '';
    dial.style.pointerEvents = there < 0.6 ? 'none' : '';
    bar.style.opacity = come;
    root.classList.toggle('plain', there < 0.55);
    cover = root.classList.toggle('cover', pos < 0.5);
    return pos - (1 - come) * 2.4 + (1 - stay) * 2.4; // the extra turn that spins it in and out
  }
  $('.ways .go').onclick = () => go(1, 1500);
  function paint() {
    frame = 0;
    const at = stage();
    const { tall, w, h, L, T, R, step, band } = shape(),
      x = canvas.getContext('2d'),
      d = devicePixelRatio || 1,
      n = clamp(Math.round(pos), 0, last);
    if (n !== said) {
      said = n;
      dial.setAttribute('aria-valuenow', n + 1);
      dial.setAttribute('aria-valuetext', P[n].dataset.name);
      bar.parentNode.classList.toggle('onlight', LIGHT[n]);
      if (inSite) tell({ at: n });
      if (drag && navigator.vibrate)
        try {
          navigator.vibrate(7);
        } catch {}
    }
    bar.style.transform = 'scaleX(' + (last ? 0.1 + (0.9 * pos) / last : 1) + ')';
    if (canvas.width !== Math.round(w * d) || canvas.height !== Math.round(h * d)) {
      canvas.width = Math.round(w * d);
      canvas.height = Math.round(h * d);
    }
    x.setTransform(d, 0, 0, d, 0, 0);
    x.clearRect(0, 0, w, h);
    if (tall) x.transform(0, 1, 1, 0, 0, 0);
    const M = L / 2,
      y = T - band / 2 - (tall ? 5 : 8),
      ink = LIGHT[n] ? '0,0,0' : '255,255,255',
      K = 10,
      rim = tall ? 15.5 : 18;
    const fade = (c) => {
      const k = clamp((c - 0.2) / 0.8, 0, 1);
      return k * k * (3 - 2 * k);
    };
    /* one even run of lines, past both ends too; they only step aside for a real icon */
    const J = Math.ceil((1.4 / step) * K),
      j0 = Math.round(at * K);
    x.fillStyle = 'rgb(' + ink + ')';
    for (let j = j0 - J; j <= j0 + J; j++) {
      const q = j / K,
        t = (q - at) * step;
      if (Math.abs(t) > 1.4) continue;
      const i = Math.round(q),
        u = M + R * Math.sin(t);
      let a = 1;
      if (i > 0 && i <= (tall ? last - 1 : last)) {
        const c = M + R * Math.sin((i - at) * step),
          near = Math.max(0, 1 - Math.abs(i - at) * 2),
          gap = (tall ? 11 : 13) * Math.cos((i - at) * step) + near * (tall ? 8 : 9);
        a = clamp((Math.abs(u - c) - gap) / 3, 0, 1);
      }
      x.globalAlpha = 0.42 * fade(Math.cos(t)) * a;
      x.fillRect(u - 0.5, y - band * 0.18, 1, band * 0.36);
    }
    for (let i = 0; i <= last; i++) {
      if (!i || (tall && i === last)) {
        icons[i].style.opacity = 0;
        continue;
      } // the first page is not on the dial, and on a phone neither is the last
      const t = (i - at) * step,
        co = Math.cos(t),
        e = icons[i];
      if (Math.abs(t) > 1.4) {
        e.style.opacity = 0;
        continue;
      }
      const u = M + R * Math.sin(t),
        near = Math.max(0, 1 - Math.abs(i - at) * 2),
        lit = near > 0.3,
        s = Math.min(1, near * 1.6);
      if (i === last) {
        e.style.opacity = near > 0.3 ? 1 : 0.8 * fade(co);
        e.style.transform = 'translate(' + u + 'px,' + y + 'px) scale(' + (0.75 + 0.55 * s) + ')';
        continue;
      }
      if (near > 0.01) {
        x.globalAlpha = Math.min(1, near * 5);
        x.beginPath();
        x.arc(u, y, rim * (0.3 + 0.7 * s), 0, 7);
        x.fillStyle = POP[n] ? '#000' : ACCENT;
        x.fill();
      }
      e.style.opacity = lit ? 1 : 0.55 * fade(co);
      e.style.color = lit ? (POP[n] ? ACCENT : '#000') : 'rgb(' + ink + ')';
      e.style.transform = 'translate(' + (tall ? y : u) + 'px,' + (tall ? u : y) + 'px) scale' + (tall ? 'Y' : 'X') + '(' + co + ')';
    }
    x.globalAlpha = 1;
  }
  main.addEventListener(
    'scroll',
    () => {
      pos = read();
      if (!anim && !drag && !wide.matches) at = Math.round(pos);
      redraw();
      clearTimeout(settle);
      settle = setTimeout(() => {
        if (anim || drag || !wide.matches) return;
        if (Math.abs(main.scrollLeft - start(at)) > 1) glide(start(at), 450);
      }, 140);
    },
    { passive: true },
  );
  addEventListener('resize', () => {
    main[axis()] = start(at);
    pos = read();
    redraw();
  });
  wide.addEventListener('change', () => {
    main.scrollLeft = main.scrollTop = 0;
    main[axis()] = start(at);
  });

  /* ---------- wheel, touch and keys ----------
   Scrolling only ever changes the page. One push is one page: what a touchpad sends afterwards, while it slows down, is ignored. */
  let felt = 0,
    force = 0;
  addEventListener(
    'wheel',
    (e) => {
      if (!wide.matches || e.ctrlKey || $('dialog[open]')) return;
      const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX,
        a = Math.abs(d),
        t = performance.now();
      e.preventDefault();
      const fresh = t - felt > 140 || a > force * 1.35 + 6 || (a >= 60 && a >= force);
      felt = t;
      force = Math.max(a, force * 0.92);
      if (!fresh || t < busy || a < 6) return;
      force = a;
      busy = t + 850;
      go(at + (d > 0 ? 1 : -1));
    },
    { passive: false },
  );
  addEventListener('message', (e) => {
    // a demo with nothing left to scroll hands the wheel back
    const d = e.data?.demoWheel,
      t = performance.now();
    if (
      !d ||
      !wide.matches ||
      $('dialog[open]') ||
      t < busy ||
      Math.abs(d) < 8 ||
      ![...document.querySelectorAll('iframe')].some((f) => f.contentWindow === e.source)
    )
      return;
    busy = t + 1100;
    go(at + (d > 0 ? 1 : -1));
  });
  let tx, ty;
  main.addEventListener(
    'touchstart',
    (e) => {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
      if (anim) {
        cancelAnimationFrame(anim);
        anim = 0;
      }
      snap(true);
    },
    { passive: true },
  );
  main.addEventListener(
    'touchend',
    (e) => {
      if (!wide.matches || e.target.closest('[data-step],input,.frame')) return;
      const dx = e.changedTouches[0].clientX - tx,
        dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) go(at + (dx < 0 ? 1 : -1));
    },
    { passive: true },
  );
  addEventListener('keydown', (e) => {
    if ($('dialog[open]')) return;
    if (e.key === 'Escape') {
      if ($('.menu.on')) links(false);
      else stepOut();
      return;
    }
    if (e.target.closest('input,select')) return;
    const own = e.target === dial,
      d = { ArrowRight: 1, PageDown: 1, ArrowLeft: -1, PageUp: -1, ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (d) {
      e.preventDefault();
      go(at + d);
    } else if (own && (e.key === 'Home' || e.key === 'End')) {
      e.preventDefault();
      go(e.key === 'Home' ? 0 : last);
    }
  });
  main.addEventListener('focusin', (e) => {
    const i = P.indexOf(e.target.closest('.panel'));
    if (wide.matches && i >= 0 && i !== at && e.target.matches(':focus-visible')) go(i);
  });

  /* ---------- dragging, flicking, scrolling or tapping the dial ---------- */
  const soft = (v) => {
    const i = Math.round(v),
      f = v - i;
    return i + f - 0.085 * Math.sin(2 * Math.PI * f);
  };
  const along = (e) => (wide.matches ? e.clientX : e.clientY),
    unit = () => {
      const g = shape();
      return g.R * g.step;
    };
  dial.addEventListener('pointerdown', (e) => {
    cancelAnimationFrame(anim);
    anim = 0;
    raw = pos;
    drag = { a: along(e), m: 0, v: 0, t: performance.now() };
    dial.setPointerCapture(e.pointerId);
    dial.classList.add('held');
  });
  dial.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const d = along(e) - drag.a,
      t = performance.now(),
      p = -d / unit();
    drag.a = along(e);
    drag.m += Math.abs(d);
    raw = clamp(raw + p, 0, last);
    drag.v = drag.v * 0.6 + (p / Math.max(4, t - drag.t)) * 0.4;
    drag.t = t;
    if (drag.m > 4) place(soft(raw));
  });
  const drop = (e) => {
    if (!drag) return;
    const q = drag;
    drag = null;
    dial.classList.remove('held');
    if (q.m <= 4) {
      const b = dial.getBoundingClientRect(),
        g = shape(),
        f = along(e) - (g.tall ? b.top + b.height / 2 : b.left + b.width / 2);
      return go(Math.round(pos + Math.asin(clamp(f / g.R, -1, 1)) / g.step), 900);
    }
    const v = performance.now() - q.t > 90 ? 0 : q.v,
      to = clamp(Math.round(raw + v * 230), 0, last);
    go(to, clamp(380 + Math.abs(to - raw) * 190, 380, 1500), 1);
  };
  dial.addEventListener('pointerup', drop);
  dial.addEventListener('pointercancel', drop);
  let spin,
    wheeling = 0;
  dial.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      cancelAnimationFrame(anim);
      anim = 0;
      if (!wheeling) {
        raw = pos;
        wheeling = 1;
      }
      raw = clamp(raw + (Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX) / 260, 0, last);
      place(soft(raw));
      at = Math.round(raw);
      clearTimeout(spin);
      spin = setTimeout(() => {
        wheeling = 0;
        go(Math.round(raw), 420, 1);
      }, 150);
    },
    { passive: false },
  );

  /* ---------- reveal pages and play videos only while visible ---------- */
  const seen = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('seen')), { threshold: 0.12 });
  P.forEach((p) => seen.observe(p));
  const near = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          wake(e.target);
          near.unobserve(e.target);
        }
      }),
    { root: main, rootMargin: '200%' },
  );
  addEventListener('load', () => P.forEach((p) => near.observe(p)));
  const visible = new WeakMap();
  const sync = (v) => {
    const inFrame = v.parentElement.matches('.frame,.bot,.duo'),
      ok = visible.get(v) && (!inFrame || (v.classList.contains('on') && !v.closest('.duo:not(.on)'))) && !calm.matches;
    if (ok) {
      if (v.paused) {
        if (inFrame) v.currentTime = 0;
        v.play().catch(() => {});
      }
    } else v.pause();
  };
  const watch = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        visible.set(e.target, e.isIntersecting);
        sync(e.target);
      }),
    { threshold: 0.3 },
  );
  $$('video').forEach((v) => watch.observe(v));

  /* ---------- helpers for anything you step through ---------- */
  const steps = (el, len, show) => {
    let i = -1;
    const f = (n) => {
      i = n;
      show(n);
    };
    el.step = (d) => {
      if (i + d < 0 || i + d >= len) return false;
      f(i + d);
      return true;
    };
    f(0);
    return f;
  };
  const press = (buttons, i) => buttons.forEach((b, n) => b.setAttribute('aria-pressed', n === i));
  const swap = (box, i) =>
    $$('[data-shot]', box).forEach((m, n) => {
      m.classList.toggle('on', n === i);
      if (m.tagName === 'VIDEO') sync(m);
      else $$('video', m).forEach(sync);
    });
  /* only a mouse that really moves counts, not a page that slides in under it */
  const hover = (b, f) => {
    let t;
    b.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && !t && (e.movementX || e.movementY)) t = setTimeout(f, 110);
    });
    b.addEventListener('pointerleave', () => {
      clearTimeout(t);
      t = 0;
    });
    b.addEventListener('click', f);
  };
  const swipe = (el, f) => {
    let x;
    el.addEventListener('touchstart', (e) => (x = e.touches[0].clientX), { passive: true });
    el.addEventListener(
      'touchend',
      (e) => {
        const d = e.changedTouches[0].clientX - x;
        if (Math.abs(d) > 40) f(d < 0 ? 1 : -1);
      },
      { passive: true },
    );
  };
  const el = (tag, html, cls) => {
    const n = document.createElement(tag);
    if (tag === 'button') n.type = 'button';
    if (cls) n.className = cls;
    n.innerHTML = html;
    return n;
  };

  /* ---------- viewers ---------- */
  $$('.view:not(.demo)').forEach((v) => {
    const B = $$('.list button', v),
      box = $('.frame', v),
      cap = $('.cap', v),
      terms = $('.terms dl', v);
    if (!B.length) return;
    const f = steps(v, B.length, (i) => {
      press(B, i);
      swap(box, i);
      cap.textContent = $('p span', B[i]).textContent;
      if (terms)
        terms.innerHTML = JSON.parse(B[i].dataset.terms)
          .map(([a, b]) => '<div><dt>' + a + '</dt><dd>' + b + '</dd></div>')
          .join('');
      v.dispatchEvent(new CustomEvent('show', { detail: i }));
    });
    B.forEach((b, i) => hover(b, () => f(i)));
    swipe(box, (d) => v.step(d));
  });

  /* ---------- two pictures in one frame ---------- */
  $$('.duo').forEach((d) => {
    const B = $$('.which button', d),
      M = [...d.children].filter((m) => m.matches('img,video'));
    B.forEach((b, i) =>
      b.addEventListener('click', () => {
        press(B, i);
        M.forEach((m, n) => {
          m.classList.toggle('on', n === i);
          if (m.tagName === 'VIDEO') sync(m);
        });
      }),
    );
  });

  /* ---------- outcomes: a row grows under the mouse, or when tapped ---------- */
  $$('.outcomes').forEach((list) => {
    const L = [...list.children],
      open = (n) => {
        list.classList.toggle('picked', n >= 0);
        L.forEach((l, i) => {
          l.classList.toggle('on', i === n);
          l.firstChild.setAttribute('aria-expanded', i === n);
        });
      };
    L.forEach((l, i) => {
      l.addEventListener('pointerenter', (e) => {
        if (e.pointerType === 'mouse') open(i);
      });
      l.firstChild.addEventListener('click', (e) => {
        if (e.detail && matchMedia('(hover:hover)').matches) return open(i);
        open(l.classList.contains('on') ? -1 : i);
      });
      l.addEventListener('focusin', () => {
        if (l.matches(':has(:focus-visible)')) open(i);
      });
    });
    list.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') open(-1);
    });
  });

  /* ---------- the three notes become tabs on a phone ---------- */
  $$('.me').forEach((m) => {
    const B = $$('.tabs button', m),
      D = $$('dl>div', m);
    B.forEach(
      (b, i) =>
        (b.onclick = () => {
          press(B, i);
          D.forEach((q, n) => q.classList.toggle('on', n === i));
        }),
    );
  });

  /* ---------- the landing scene: everything has a depth, screens come forward, tags and stickers can be dragged and flicked ---------- */
  {
    const f = $('.fan'),
      page = $('.start'),
      C = [...f.children],
      screens = C.filter((c) => c.tagName === 'BUTTON'),
      card = $('.c', f),
      DEPTH = { 1: 38, 2: 20, 3: -9, 4: -22, 5: -34 };
    let px = 0,
      py = 0,
      x = 0,
      y = 0,
      r = 0,
      front = 10;
    const loop = () => {
      x += (px - x) * 0.09;
      y += (py - y) * 0.09;
      C.forEach((c) => {
        const k = DEPTH[c.dataset.z];
        c.style.setProperty('--tx', (-x * k).toFixed(2) + 'px');
        c.style.setProperty('--ty', (-y * k).toFixed(2) + 'px');
      });
      r = Math.abs(px - x) + Math.abs(py - y) > 0.002 ? requestAnimationFrame(loop) : 0;
    };
    const aim = (a, b) => {
      px = a;
      py = b;
      if (!r && !calm.matches) r = requestAnimationFrame(loop);
    };
    page.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse') aim((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
    });
    page.addEventListener('pointerleave', () => aim(0, 0));
    const lift = (c) => {
      screens.forEach((q) => q.classList.toggle('up', q === c && c !== card));
      f.classList.toggle('busy', !!c && c !== card);
    };
    screens.forEach((c) => (c.onclick = () => lift(c.classList.contains('up') ? null : c)));
    f.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse') lift(null);
    });

    $$('.tag,.stk', f).forEach((s) => {
      let ox = 0,
        oy = 0,
        vx = 0,
        vy = 0,
        turn = 0,
        held = null,
        slide = 0,
        box;
      const put = () => {
        s.style.setProperty('--dx', ox.toFixed(1) + 'px');
        s.style.setProperty('--dy', oy.toFixed(1) + 'px');
        s.style.setProperty('--turn', turn.toFixed(1) + 'deg');
      };
      const keep = () => {
        // stay on the page, and bounce off its edges
        const L = 6 - box.l,
          R = innerWidth - 6 - box.r,
          T = 6 - box.t,
          D = innerHeight - 6 - box.b;
        if (ox < L) {
          ox = L;
          vx *= -0.55;
        }
        if (ox > R) {
          ox = R;
          vx *= -0.55;
        }
        if (oy < T) {
          oy = T;
          vy *= -0.55;
        }
        if (oy > D) {
          oy = D;
          vy *= -0.55;
        }
      };
      const measure = () => {
        const q = s.getBoundingClientRect();
        box = { l: q.left - ox, r: q.right - ox, t: q.top - oy, b: q.bottom - oy };
      };
      s.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        cancelAnimationFrame(slide);
        measure();
        held = { x: e.clientX - ox, y: e.clientY - oy, a: e.clientX, b: e.clientY, t: performance.now() };
        vx = vy = 0;
        s.setPointerCapture(e.pointerId);
        s.classList.add('held');
        s.style.zIndex = ++front;
      });
      s.addEventListener('pointermove', (e) => {
        if (!held) return;
        const t = performance.now(),
          d = Math.max(6, t - held.t);
        vx = vx * 0.5 + ((e.clientX - held.a) / d) * 8;
        vy = vy * 0.5 + ((e.clientY - held.b) / d) * 8;
        held.a = e.clientX;
        held.b = e.clientY;
        held.t = t;
        ox = e.clientX - held.x;
        oy = e.clientY - held.y;
        turn = clamp(turn * 0.9 + vx * 0.35, -24, 24);
        keep();
        put();
      });
      const drop = () => {
        if (!held) return;
        if (performance.now() - held.t > 90) vx = vy = 0;
        held = null;
        s.classList.remove('held');
        const go = () => {
          ox += vx;
          oy += vy;
          vx *= 0.94;
          vy *= 0.94;
          turn += vx * 0.22;
          keep();
          put();
          if (Math.hypot(vx, vy) > 0.15) slide = requestAnimationFrame(go);
        };
        if (!calm.matches) slide = requestAnimationFrame(go);
      };
      s.addEventListener('pointerup', drop);
      s.addEventListener('pointercancel', drop);
    });
    addEventListener('resize', () =>
      $$('.tag,.stk', f).forEach((s) => {
        s.style.removeProperty('--dx');
        s.style.removeProperty('--dy');
      }),
    );
  }

  /* ---------- on a phone the project chips are one endless line: it drifts, and can be swiped ---------- */
  {
    const row = $('.kinds'),
      own = [...row.children];
    let x = 0,
      rest = 0,
      touching = false;
    for (let n = 0; n < 3; n++)
      own.forEach((li) => {
        const c = li.cloneNode(true);
        c.className = 'copy';
        c.setAttribute('aria-hidden', 'true');
        row.append(c);
      });
    const lap = () => row.children[own.length].offsetLeft - own[0].offsetLeft;
    const wrap = () => {
      const L = lap();
      if (!L) return;
      if (row.scrollLeft >= L * 2) row.scrollLeft -= L;
      else if (row.scrollLeft < 2) row.scrollLeft += L;
    };
    row.addEventListener(
      'scroll',
      () => {
        if (!wide.matches) wrap();
      },
      { passive: true },
    );
    row.addEventListener('pointerdown', () => {
      touching = true;
    });
    for (const ev of ['pointerup', 'pointercancel', 'touchend'])
      addEventListener(
        ev,
        () => {
          if (touching) {
            touching = false;
            rest = performance.now() + 1800;
          }
        },
        { passive: true },
      );
    let before = 0;
    const drift = (t) => {
      const d = Math.min(50, t - before);
      before = t;
      if (!wide.matches && pos < 0.5 && !touching && t > rest) {
        if (Math.abs(x - row.scrollLeft) > 2) x = row.scrollLeft;
        x += d * 0.022;
        row.scrollLeft = x;
      }
      requestAnimationFrame(drift);
    };
    if (!calm.matches) requestAnimationFrame(drift);
  }

  /* ---------- cards and buttons that jump to a page ---------- */
  /* contributions: the cut-out lifts while a finger is on it, and drops if the finger turns out to be scrolling */
  $$('.scatter button').forEach((b, i) => {
    b.style.setProperty('--n', i);
    const up = () => b.classList.remove('down');
    b.addEventListener('pointerdown', () => b.classList.add('down'));
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, up);
    b.addEventListener('contextmenu', (e) => {
      if (b.classList.contains('down')) e.preventDefault();
    });
  });
  $$('.scatter').forEach((s) => {
    const B = $$('button', s),
      head = $('h2', s);
    let on = null;
    B.forEach((b) => {
      b.append(
        el(
          'span',
          '<span class="top3">' +
            $('b', b).textContent +
            '</span><span class="txt">' +
            b.dataset.text +
            '</span><span class="chips">' +
            b.dataset.terms
              .split('|')
              .map((t) => '<i>' + t + '</i>')
              .join('') +
            '</span>',
          'about',
        ),
      );
    });
    /* the text opens where the sticker is, and moves aside only for the edges of the page and the heading */
    const seat = (b) => {
      const card = $('.about', b),
        pic = $('.pic', b),
        W = s.clientWidth,
        H = s.clientHeight,
        w = card.offsetWidth,
        h = card.offsetHeight,
        bx = b.offsetLeft - b.offsetWidth / 2,
        by = b.offsetTop - b.offsetHeight / 2;
      const px = bx + pic.offsetLeft + pic.offsetWidth / 2,
        py = by + pic.offsetTop + pic.offsetHeight / 2,
        edge = wide.matches ? parseFloat(css.getPropertyValue('--pad')) || 60 : 16,
        side = wide.matches ? innerWidth * 0.05 : edge;
      let x = clamp(px - w / 2, side, W - side - w),
        y = clamp(py - h / 2, wide.matches ? 34 : 14, H - (wide.matches ? 84 : 58) - h);
      const S = s.getBoundingClientRect(),
        r = document.createRange();
      r.selectNodeContents(head);
      const q = r.getBoundingClientRect(),
        hx = q.left - S.left - 26,
        hr = q.right - S.left + 26,
        hy = q.top - S.top - 18,
        hb = q.bottom - S.top + (wide.matches ? 52 : 46);
      if (x < hr && x + w > hx && y < hb && y + h > hy) {
        const up = hy - h,
          down = hb;
        y = !wide.matches || up < 20 || Math.abs(down - y) < Math.abs(up - y) ? down : up;
      }
      b.style.setProperty('--cx', x - bx + 'px');
      b.style.setProperty('--cy', y - by + 'px');
    };
    const tell = (b) => {
      if (b === on) return;
      on = b;
      s.classList.add('met');
      if (b) seat(b);
      s.classList.toggle('telling', !!b);
      B.forEach((q) => q.classList.toggle('told', q === b));
    };
    B.forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'mouse' && (e.movementX || e.movementY)) tell(b);
      });
      b.addEventListener('pointerleave', (e) => {
        if (e.pointerType === 'mouse') tell(null);
      });
      b.addEventListener('focus', () => {
        if (b.matches(':focus-visible')) tell(b);
      });
      b.addEventListener('blur', () => tell(null));
      b.addEventListener('click', (e) => {
        if (e.pointerType === 'touch' && on !== b) {
          e.stopImmediatePropagation();
          tell(b);
        }
      }); // the first tap tells, the second opens
    });
    s.addEventListener('click', (e) => {
      if (!e.target.closest('button')) tell(null);
    });
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) tell(null);
    }).observe(s);
  });
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => go(b.dataset.go.split('/')[0], 1200)));

  /* ---------- issues found, as dots ---------- */
  $$('.audit').forEach((a) => {
    const { themes, pages, notes, links } = JSON.parse($('script', a).textContent),
      grid = $('.grid', a),
      out = $('.said', a),
      ul = $('.list', a);
    const n = (p, t) => pages[p][1][t].reduce((s, v) => s + v, 0),
      sum = (ps, ts) => ps.reduce((s, p) => s + ts.reduce((q, t) => q + n(p, t), 0), 0);
    const allP = pages.map((_, i) => i),
      allT = themes.map((_, i) => i),
      total = sum(allP, allT);
    let d = 0;
    grid.innerHTML =
      '<div class="rows"><div class="row"><span></span>' +
      themes.map((t) => '<span>' + t + '</span>').join('') +
      '<span></span></div>' +
      pages
        .map(
          ([name, cells], p) =>
            '<div class="row"><button type="button" aria-pressed="false">' +
            name +
            '</button>' +
            cells
              .map(
                (c, t) =>
                  '<div class="cell" data-t="' +
                  t +
                  '" data-p="' +
                  p +
                  '">' +
                  c
                    .map((k, s) => ('<i class="s' + s + '" style="--d:X"></i>').repeat(k))
                    .join('')
                    .replace(/X/g, () => d++) +
                  '</div>',
              )
              .join('') +
            '<b>' +
            sum([p], allT) +
            '</b></div>',
        )
        .join('') +
      '</div><div class="key"><span style="--c:var(--minor)">Minor</span><span style="--c:var(--major)">Major</span><span style="--c:var(--severe)">Severe</span></div>';
    if (total > 90) $$('.cell i', grid).forEach((i) => i.style.setProperty('--d', i.style.getPropertyValue('--d') * 0.45));
    const rows = $$('.row>button', grid),
      cells = $$('.cell', grid);
    ['All issues', ...themes].forEach((t, i) => {
      const li = document.createElement('li');
      li.innerHTML =
        '<button type="button"><b>' +
        t +
        ' <span style="opacity:.6;font-weight:500">' +
        (i ? sum(allP, [i - 1]) : total) +
        '</span></b></button>';
      ul.append(li);
    });
    const B = $$('button', ul);
    const say = (num, text, link) => {
      out.innerHTML = '<strong>' + num + '</strong><p>' + text + '</p>' + (link ? '<button type="button">' + link[1] + '</button>' : '');
      if (link) $('button', out).onclick = () => go(link[0], 1300);
    };
    const f = steps(a, B.length, (i) => {
      press(B, i);
      press(rows, -1);
      cells.forEach((c) => c.classList.toggle('dimmed', i && +c.dataset.t !== i - 1));
      say(i ? sum(allP, [i - 1]) : total, notes[i]);
      const box = $('.rows', grid),
        col = i && $$('.row:first-child span', grid)[i];
      if (box.scrollWidth > box.clientWidth) box.scrollTo({ left: col ? col.offsetLeft - 96 : 0, behavior: 'smooth' });
    });
    B.forEach((b, i) => hover(b, () => f(i)));
    rows.forEach(
      (b, p) =>
        (b.onclick = () => {
          press(rows, p);
          press(B, -1);
          cells.forEach((c) => c.classList.toggle('dimmed', +c.dataset.p !== p));
          const severe = pages[p][1].reduce((s, c) => s + c[2], 0);
          say(
            sum([p], allT),
            pages[p][2] || pages[p][0] + ' had ' + sum([p], allT) + ' issues, ' + severe + ' of them severe.',
            links?.[p],
          );
        }),
    );
  });

  /* ---------- site map and sketches ---------- */
  if ($('.ia')) {
    const DATA = window.DATA,
      IMG = window.IMG,
      count = Object.keys(DATA.sitemap).length,
      cols = $('.cols'),
      line = $('.bus i');
    const D = Object.entries(DATA.sitemap).map(([a, b], i) => {
      const d = el('div', '<button type="button">' + a + '</button><ul>' + b.map((x) => '<li>' + x + '</li>').join('') + '</ul>');
      hover(d, () => f(i));
      cols.append(d);
      return d;
    });
    const f = steps(cols, count, (i) => {
      D.forEach((d, n) => d.classList.toggle('on', n === i));
      const x = ((i - (count - 1) / 2) / (count - 1)) * 100;
      line.style.left = 50 + Math.min(0, x) + '%';
      line.style.width = Math.abs(x) + '%';
      line.className = x < 0 ? 'l' : 'r';
    });
    $('.ia').style.setProperty('--n', count);
    const S = DATA.sketches || [],
      box = $('.papers');
    S.forEach((x, i) => {
      const m = new Image();
      m.src = IMG['ia-' + (i + 1)];
      m.alt = '';
      m.style.setProperty('--i', i);
      box.append(m);
    });
    box.style.setProperty('--count', S.length);
    if (S.length)
      $('.bundle').onclick = () => {
        const d = el(
          'dialog',
          '<div class="leaf"><img alt=""><div class="foot"><div class="notes">' +
            S.map(([a, b]) => '<div><h3>' + a + '</h3><p>' + b + '</p></div>').join('') +
            '</div><div class="pills"></div></div></div><button type="button" class="leave" aria-label="Close"><i class="ic">close</i></button>',
          'sheet',
        );
        const m = $('img', d),
          notes = $$('.notes>div', d);
        let at = 0; // every note takes the same space, so the card never changes size
        const B = S.map((x, i) => {
          const b = el('button', x[0]);
          b.onclick = () => show(i);
          $('.pills', d).append(b);
          return b;
        });
        const show = (i) => {
          at = (i + S.length) % S.length;
          press(B, at);
          m.src = IMG['ia-' + (at + 1)];
          m.alt = 'Draft: ' + S[at][0];
          notes.forEach((n, k) => n.classList.toggle('on', k === at));
        };
        $('.leave', d).onclick = () => d.close();
        swipe(m, (s) => show(at + s));
        d.onclick = (e) => {
          if (e.target === d) d.close();
        };
        d.onkeydown = (e) => {
          if (e.key === 'ArrowRight') show(at + 1);
          if (e.key === 'ArrowLeft') show(at - 1);
        };
        d.onclose = () => d.remove();
        document.body.append(d);
        show(0);
        d.showModal();
      };
  }

  /* ---------- live demos: files are fetched when their page is reached ---------- */
  const asked = {};
  addEventListener('message', (e) => {
    const m = e.data;
    if (m?.portfolio && m.file) {
      asked[m.file]?.forEach((f) => f(m.html));
      delete asked[m.file];
    }
  });
  const load = (frame, file) => {
    if (window.PREVIEW) {
      (asked[file] ||= []).push((html) => (frame.srcdoc = html));
      tell({ need: file });
    } else frame.src = '../demo/' + file;
  };
  $$('.demo').forEach((v) => {
    const { file, name, w, h, phone } = v.dataset,
      box = $('.' + (phone ? 'phone' : 'wide'), v);
    const fit = () => {
      const f = $('iframe', box);
      if (!f || !box.clientWidth) return;
      const s = phone ? box.clientHeight / h : box.clientWidth / w;
      f.style.transform = 'scale(' + s + ')';
      if (!phone) f.style.height = box.clientHeight / s + 'px';
    };
    const put = () => {
      if (!wide.matches || $('iframe', box)) return;
      const f = document.createElement('iframe');
      f.title = name;
      f.name = 'inline';
      load(f, file);
      box.append(f);
      fit();
    };
    new IntersectionObserver(([e]) => e.isIntersecting && put(), { threshold: 0.2 }).observe($('.frame', v));
    new ResizeObserver(fit).observe(box);
    const open = () => {
      const d = document.createElement('dialog');
      d.className = 'full' + (phone ? ' narrow' : '');
      d.setAttribute('aria-label', name);
      const f = document.createElement('iframe');
      f.title = name;
      load(f, file);
      const b = el('button', '<i class="ic">close</i>Close demo'),
        win = el('div', '', 'win');
      /* on a computer the demo keeps its own proportions and sits in the middle, as large as the window allows */
      const size = () => {
        const s = wide.matches ? Math.min((innerWidth - 80) / w, (innerHeight - 124) / h) : 0;
        win.style.width = s ? w * s + 'px' : '';
        win.style.height = s ? h * s + 'px' : '';
        f.style.cssText = s ? 'width:' + w + 'px;height:' + h + 'px;transform:scale(' + s + ')' : '';
      };
      b.onclick = () => d.close();
      d.onclose = () => {
        removeEventListener('resize', size);
        d.remove();
      };
      addEventListener('resize', size);
      size();
      win.append(f);
      d.append(win, b);
      document.body.append(d);
      d.showModal();
    };
    $('.expand', v).onclick = open;
    $('.poster', v).onclick = open;
    $$('[data-live="' + file + '"]').forEach((b) =>
      b.addEventListener('click', () => {
        links(false);
        open();
      }),
    );
  });

  /* a demo that is part of the page: it fills its box on a computer, and has the phone's own layout on a phone */
  $$('.product').forEach((v) => {
    const { file, name, h } = v.dataset,
      f = document.createElement('iframe');
    f.title = name;
    f.name = 'inline';
    const fit = () => {
      const s = wide.matches ? v.clientHeight / h : 1;
      f.style.cssText = 'width:' + v.clientWidth / s + 'px;height:' + v.clientHeight / s + 'px;transform:scale(' + s + ')';
    };
    new IntersectionObserver(
      ([e], io) => {
        if (e.isIntersecting) {
          io.disconnect();
          load(f, file);
          v.append(f);
          fit();
        }
      },
      { threshold: 0.05 },
    ).observe(v);
    new ResizeObserver(fit).observe(v);
  });

  /* ---------- back, links, next project ---------- */
  function back() {
    if (inSite) tell({ back: 1 });
    else location.href = '../index.html';
  }
  /* one spring for both ends of a project on a phone: a = where it is, z = where it rests */
  function spring(a, z, put, k = 210, c = 16) {
    let v = 0,
      last = performance.now(),
      id = 0;
    if (calm.matches) {
      put(z);
      return () => {};
    }
    const f = (now) => {
      let dt = Math.min(0.034, (now - last) / 1000);
      last = now;
      for (; dt > 0; dt -= 0.004) {
        const h = Math.min(0.004, dt);
        v += (-k * (a - z) - c * v) * h;
        a += v * h;
      }
      if (Math.abs(a - z) < 0.3 && Math.abs(v) < 6) {
        put(z);
        return;
      }
      put(a);
      id = requestAnimationFrame(f);
    };
    id = requestAnimationFrame(f);
    return () => cancelAnimationFrame(id);
  }
  /* which way a finger is going, once it has moved enough to tell */
  const heading = (e, from) => {
    const x = e.touches[0].clientX - from.x,
      y = e.touches[0].clientY - from.y;
    return Math.hypot(x, y) < 5 ? 0 : Math.abs(x) > Math.abs(y) ? 'side' : y > 0 ? 'down' : 'up';
  };

  /* the end is soft: pull past it and the page stretches up, then falls back */
  {
    const page = P[last],
      ends = () => !wide.matches && last && main.scrollTop >= main.scrollHeight - main.clientHeight - 2 && !$('dialog[open]');
    let from = null,
      d = 0,
      stop = () => {};
    const put = (v) => {
      d = v;
      page.style.transform = v ? 'translate3d(0,' + (-v).toFixed(2) + 'px,0)' : '';
    };
    page.addEventListener(
      'touchstart',
      (e) => {
        if (!ends() || e.touches.length > 1) {
          from = null;
          return;
        }
        stop();
        from = { x: e.touches[0].clientX, y: e.touches[0].clientY, on: d > 1, base: d };
      },
      { passive: true },
    );
    page.addEventListener(
      'touchmove',
      (e) => {
        if (!from) return;
        const y = from.y - e.touches[0].clientY;
        if (!from.on) {
          if (y <= 0 || Math.abs(e.touches[0].clientX - from.x) > y) {
            if (heading(e, from)) from = null;
            return;
          }
          from.on = true;
        }
        if (y < -24 && !from.base) {
          drop();
          return go(last - 1);
        }
        if (e.cancelable) e.preventDefault();
        put(Math.max(0, from.base + 130 * (1 - Math.exp(-y / 170))));
      },
      { passive: false },
    );
    const drop = () => {
      from = null;
      if (d) {
        stop();
        stop = spring(d, 0, put, 230, 13);
      }
    };
    page.addEventListener('touchend', drop);
    page.addEventListener('touchcancel', drop);
  }

  $$('.field').forEach((n) => n.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true })); // swiping the photos doesn't change the item
  /* the way out is "All projects" on the first page, and on a phone also a pull from the top */
  const out = $('.out');
  let going = false;
  function exit() {
    if (going) return;
    going = true;
    setTimeout(() => (going = false), 2500);
    out.classList.add('dealt');
    back();
  }
  const stepOut = () => (cover ? exit() : go(0, 900));
  $$('.ways .all, .links .works').forEach((b) => (b.onclick = exit));
  $('.back').onclick = () => go(0, 900);
  {
    const page = $('.start'),
      LIMIT = 118;
    /* on a phone the words and cards are part of the first page, sitting just above its top edge, so they can only move with it */
    page.append(out);
    let from = null,
      d = 0,
      idle,
      sum = 0,
      used = false,
      stop = () => {};
    const pull = (v) => {
      d = v;
      root.style.setProperty('--pull', v.toFixed(1) + 'px');
      root.style.setProperty('--p', clamp(v / LIMIT, 0, 1).toFixed(3));
    };
    const drag = (v) => {
      // v: how far the finger has come; it gets heavier on the way
      if (going) return;
      used = true;
      stop();
      pull(200 * (1 - Math.exp(-Math.max(0, v) / 200)));
      if (d >= LIMIT) {
        from = null;
        navigator.vibrate?.(8);
        exit();
      }
    };
    const release = () => {
      from = null;
      sum = 0;
      if (going || !d) return;
      stop();
      stop = spring(d, 0, (v) => pull(Math.max(0, v)), 210, 22);
    };
    const top = () => !wide.matches && pos < 0.02 && main.scrollTop <= 1 && !$('dialog[open]');
    page.addEventListener(
      'touchstart',
      (e) => {
        from =
          top() && e.touches.length === 1 && !e.target.closest('.tag,.stk')
            ? { x: e.touches[0].clientX, y: e.touches[0].clientY, on: false }
            : null;
      },
      { passive: true },
    );
    page.addEventListener(
      'touchmove',
      (e) => {
        if (!from) return;
        const y = e.touches[0].clientY - from.y;
        if (!from.on) {
          if (y <= 0 || Math.abs(e.touches[0].clientX - from.x) > y) {
            if (heading(e, from)) from = null;
            return;
          }
          from.on = true;
        } // claimed on the first move down, so the phone's own bounce never starts
        if (y < -24) {
          release();
          return go(1);
        } // changed their mind
        if (e.cancelable) e.preventDefault();
        drag(y);
      },
      { passive: false },
    );
    page.addEventListener('touchend', release);
    page.addEventListener('touchcancel', release);
    addEventListener(
      'wheel',
      (e) => {
        // a narrow window on a computer
        if (!top() || e.deltaY >= 0) return;
        sum -= e.deltaY * 0.5;
        drag(sum);
        clearTimeout(idle);
        idle = setTimeout(release, 200);
      },
      { passive: true },
    );
    /* once per visit the page dips by itself, to show that something is up there */
    window.hintPull = () => {
      let old = true;
      try {
        old = sessionStorage.pullHint;
        sessionStorage.pullHint = 1;
      } catch {}
      if (!old && !calm.matches)
        setTimeout(() => {
          if (used || !top()) return;
          stop = spring(0, 100, pull, 120, 17);
          setTimeout(() => {
            if (!used) {
              stop();
              stop = spring(d, 0, (v) => pull(Math.max(0, v)), 150, 21);
            }
          }, 1500);
        }, 1500);
    };
  }
  $$('[data-open]').forEach(
    (b) =>
      (b.onclick = () => {
        if (inSite) tell({ open: b.dataset.open });
        else location.href = b.dataset.open + '.html';
      }),
  );
  const menu = $('.menu'),
    more = $('.more');
  function links(on) {
    menu.classList.toggle('on', on);
    more.setAttribute('aria-expanded', on);
  }
  more.onclick = () => links(!menu.classList.contains('on'));
  addEventListener('pointerdown', (e) => {
    if (!e.target.closest('.menu,.more')) links(false);
  });
  const copy = $('.copy', menu);
  copy.onclick = async () => {
    const u = 'https://ishsingh.co/#project/' + id;
    try {
      await navigator.clipboard.writeText(u);
      copy.textContent = 'Copied';
      setTimeout(() => (copy.textContent = 'Copy project link'), 1800);
    } catch {
      prompt('Copy project link', u);
    }
  };

  /* ---------- the corner buttons step aside after a moment, and any touch, movement or scroll brings them back ---------- */
  {
    const root = document.documentElement,
      fabs = $$('.fab');
    let timer,
      slept = false;
    const busy = () =>
      root.classList.contains('plain') ||
      menu.classList.contains('on') ||
      $('dialog[open]') ||
      fabs.some((b) => b.matches(':focus-visible') || (matchMedia('(hover:hover)').matches && b.matches(':hover')));
    const sleep = () => {
      if (busy()) timer = setTimeout(sleep, 1000);
      else root.classList.add('quiet');
    };
    const wake = () => {
      root.classList.remove('quiet');
      clearTimeout(timer);
      timer = setTimeout(sleep, 2500);
    };
    addEventListener(
      'pointerdown',
      () => {
        slept = root.classList.contains('quiet');
        wake();
      },
      true,
    );
    for (const ev of ['pointermove', 'wheel', 'touchmove', 'keydown']) addEventListener(ev, wake, { capture: true, passive: true });
    main.addEventListener('scroll', wake, { passive: true });
    fabs.forEach((b) =>
      b.addEventListener(
        'click',
        (e) => {
          if (slept && e.detail) {
            e.stopImmediatePropagation();
            slept = false;
          }
        },
        true,
      ),
    ); // a tap on a hidden button only shows it
    wake();
  }

  window.Case = { $, $$, clamp, wide, calm, go, steps, press, swap, hover, swipe, el, sync, ACCENT, MAIN, img: window.IMG || {} };
  document.fonts.ready.then(redraw);
  pos = read();
  redraw();

  /* ---------- arriving and leaving inside the site: only the project card is on the page, then the rest ---------- */
  if (inSite) {
    const card = $('.fan .c');
    const spot = () => {
      const r = card.getBoundingClientRect();
      return { x: r.left, y: r.top, w: r.width, h: r.height, r: parseFloat(getComputedStyle(card).borderTopLeftRadius) };
    };
    const pause = (ms) => new Promise((r) => setTimeout(r, ms));
    root.classList.add('folded', 'still', 'empty');
    addEventListener('message', async (e) => {
      if (e.source !== window.parent || !e.data?.portfolio) return;
      if (e.data.play) {
        root.classList.remove('still', 'empty');
        void card.offsetWidth;
        root.classList.remove('folded');
        if (!wide.matches) window.hintPull?.();
      }
      if (e.data.leave) {
        $$('dialog[open]').forEach((d) => d.close());
        links(false);
        root.classList.add('folded');
        await pause(calm.matches ? 0 : 260);
        tell({ left: 1, card: spot() });
        await pause(50);
        root.classList.add('empty'); // the travelling card is in its place by now
      }
    });
    Promise.race([document.fonts.ready, pause(500)]).then(() => requestAnimationFrame(() => tell({ ready: 1, card: spot() })));
  }
})();
