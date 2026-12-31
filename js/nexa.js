/* NEXA only: calculator, site map, Help Me Select, 55° motif, type and icons, brand words */
(() => {
  const { $, $$, clamp, calm, press, el, img: IMG } = window.Case,
    DATA = window.DATA;

  /* ---------- calculator in words: every blank is a real choice, and the form shows the same answers ---------- */
  {
    /* the number beside each option scales one real quote: Jimny, Zeta manual, Solitaire, 3,367 a month */
    const ASK = {
      model: [
        ['Jimny', 1],
        ['Baleno', 0.82],
        ['XL6', 1.06],
        ['Grand Vitara', 1.24],
      ],
      variant: [
        ['Zeta manual', 1],
        ['Zeta automatic', 1.05],
        ['Alpha manual', 1.08],
        ['Alpha automatic', 1.13],
      ],
      date: [
        ['10 December', 1],
        ['10 September', 1],
        ['10 June', 1],
        ['10 March', 1],
      ],
      plan: [
        ['Solitaire', 1],
        ['Royal Platinum', 0.78],
        ['Platinum', 0.55],
      ],
    };
    const TILL = ['sixth', 'fifth', 'fourth'],
      got = { model: 0, variant: 0, date: 0, plan: 0 };
    const box = $('.try'),
      say = $('.say'),
      form = $('.form'),
      blanks = [...$$('u', say), $('strong', say)],
      B = $$('.two-way button');
    let T = [],
      played = false;
    const all = () => {
      T.forEach(clearTimeout);
      T = [];
      blanks.forEach((e) => e.classList.remove('off'));
    };
    const draw = () => {
      $$('[data-k]', box).forEach((e) => {
        const k = e.dataset.k;
        $('span', e).textContent = ASK[k][got[k]][0];
        $('select', e).selectedIndex = got[k];
      });
      const cost = Object.keys(ASK).reduce((v, k) => v * ASK[k][got[k]][1], 3367);
      $$('.price', box).forEach((e) => {
        e.textContent = '₹' + Math.round(cost).toLocaleString('en-IN');
        if (!calm.matches && played)
          e.animate(
            [
              { opacity: 0, translate: '0 8px' },
              { opacity: 1, translate: '0 0' },
            ],
            { duration: 380, easing: 'ease-out' },
          );
      });
      $$('.till', box).forEach((e) => (e.textContent = 'Cover runs up to the ' + TILL[got.plan] + ' year.'));
    };
    $$('[data-k]', box).forEach((e) => {
      const k = e.dataset.k,
        s = $('select', e);
      s.innerHTML = ASK[k].map((o) => '<option>' + o[0] + '</option>').join('');
      s.onchange = () => {
        all();
        played = true;
        got[k] = s.selectedIndex;
        draw();
      };
      s.onpointerdown = all;
      s.onfocus = all;
    });
    draw();
    const show = (i) => {
      press(B, i);
      box.classList.toggle('isform', !!i);
      say.inert = !!i;
      form.inert = !i;
      all();
    };
    B.forEach((b, i) => (b.onclick = () => show(i)));
    show(0);
    /* the first time it is seen, the sentence fills itself in */
    if (!calm.matches) blanks.forEach((e) => e.classList.add('off'));
    new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || played || calm.matches) return;
        played = true;
        blanks.forEach((b, i) => T.push(setTimeout(() => b.classList.remove('off'), i < 4 ? 500 + i * 520 : 2700)));
      },
      { threshold: 0.4 },
    ).observe(say);
  }
  /* ---------- warranty page scrolls like the real one ---------- */
  {
    const v = $('.view.page'),
      S = $$('[data-shot]', v),
      rail = $('.rail i', v);
    const f = (i) => {
      S.forEach((m, n) => (m.style.transform = 'translateY(' + (n - i) * 100 + '%)'));
      rail.style.transform = 'translateY(' + i * 100 + '%)';
    };
    v.addEventListener('show', (e) => f(e.detail));
    f(0);
  }
  /* ---- Help Me Select ---- */
  {
    const cars = [
      {
        k: 'ignis',
        n: 'Ignis',
        b: 'Hatchback',
        p: [5, 8],
        l: ['Urban commutes', 'Sports car enthusiast'],
        f: ['LED headlamp', 'Automatic climate control'],
        e: ['Petrol'],
      },
      {
        k: 'baleno',
        n: 'Baleno',
        b: 'Hatchback',
        p: [6, 10],
        l: ['Urban commutes', 'Long drives'],
        f: ['Head up display', '360 view camera', 'Cruise control', 'LED headlamp', 'Automatic climate control'],
        e: ['Petrol', 'CNG'],
      },
      {
        k: 'ciaz',
        n: 'Ciaz',
        b: 'Sedan',
        p: [9, 12],
        l: ['Business professional', 'Long drives'],
        f: ['Cruise control', 'Rear AC vents', 'LED headlamp', 'Automatic climate control'],
        e: ['Petrol'],
      },
      {
        k: 'xl6',
        n: 'XL6',
        b: 'SUV/MUV',
        p: [11.6, 14.8],
        l: ['Family getaways', 'Long drives'],
        f: ['Cruise control', '360 view camera', 'Rear AC vents', 'LED headlamp', 'Automatic climate control'],
        e: ['Petrol', 'CNG'],
      },
      {
        k: 'grandvitara',
        n: 'Grand Vitara',
        b: 'SUV/MUV',
        p: [10.7, 19.8],
        l: ['Off-road adventures', 'Family getaways', 'Luxury enthusiast', 'Eco-conscious'],
        f: [
          'Sunroof',
          'Head up display',
          '360 view camera',
          'Cruise control',
          'Drive modes',
          'Rear AC vents',
          'LED headlamp',
          'Automatic climate control',
        ],
        e: ['Petrol', 'CNG', 'Strong hybrid'],
      },
      {
        k: 'evitara',
        n: 'e Vitara',
        b: 'SUV/MUV',
        p: [16, 20.3],
        l: ['Eco-conscious', 'Luxury enthusiast', 'Urban commutes'],
        f: ['Sunroof', '360 view camera', 'Cruise control', 'Drive modes', 'Rear AC vents', 'LED headlamp', 'Automatic climate control'],
        e: ['Electric'],
      },
    ];
    const S = [
      {
        h: 'Lifestyle',
        q: 'Let us know the options that best reflect your lifestyle and preferences.',
        o: [
          'Urban commutes',
          'Sports car enthusiast',
          'Off-road adventures',
          'Family getaways',
          'Long drives',
          'Luxury enthusiast',
          'Business professional',
          'Eco-conscious',
        ],
        pic: {
          'Urban commutes': 'baleno',
          'Sports car enthusiast': 'ignis',
          'Off-road adventures': 'grandvitara',
          'Family getaways': 'xl6',
          'Long drives': 'xl6',
          'Luxury enthusiast': 'evitara',
          'Business professional': 'ciaz',
          'Eco-conscious': 'evitara',
        },
        d: 'ignis',
      },
      { h: 'Price', q: 'Do you have a budget in mind for your car? Choose a price range.', d: 'baleno' },
      {
        h: 'Body type',
        q: 'Which is your preferred vehicle?',
        o: ['Hatchback', 'Sedan', 'SUV/MUV', 'I’m open to all'],
        pic: { Hatchback: 'baleno', Sedan: 'ciaz', 'SUV/MUV': 'grandvitara', 'I’m open to all': 'xl6' },
        d: 'ciaz',
      },
      {
        h: 'Features',
        q: 'What do you want most out of your car?',
        o: [
          'Sunroof',
          'Cruise control',
          'Head up display',
          '360 view camera',
          'Automatic climate control',
          'LED headlamp',
          'Rear AC vents',
          'Drive modes',
        ],
        pic: {},
        d: 'sunroof',
      },
      {
        h: 'Engine',
        q: 'Choose a fuel type for your ride.',
        o: ['CNG', 'Petrol', 'Strong hybrid', 'Electric', 'I’m open to all'],
        pic: { Electric: 'evitara' },
        d: 'engine',
      },
    ];
    const app = $('.app');
    let at, a, photo;
    const init = () => {
      at = 0;
      a = [[], [5, 20], [], [], []];
      photo = S[0].d;
    };
    const pics = ['ignis', 'baleno', 'ciaz', 'xl6', 'grandvitara', 'evitara', 'sunroof', 'engine'];
    const head = () =>
      '<header>' +
      S.map(
        (s, i) =>
          '<span class="' + (i < at ? 'ok' : i === at ? 'now' : '') + '"><i>' + (i < at ? '✓' : i + 1) + '</i><b>' + s.h + '</b></span>',
      ).join('') +
      '</header>';
    const ready = () => at === 1 || a[at].length;
    function draw(focus) {
      if (at === 5) return result();
      const s = S[at];
      app.innerHTML =
        head() +
        '<div class="body"><div class="pic-of">' +
        pics
          .map((p) => '<img alt="" data-p="' + p + '" class="' + (p === photo ? 'on' : '') + '" src="' + IMG['hms-' + p] + '">')
          .join('') +
        '</div><div class="ask-box"><em>' +
        (at + 1) +
        '/5</em><h3 tabindex="-1">' +
        s.q +
        '</h3>' +
        (at === 1
          ? '<div class="rng"><label>From <output>₹' +
            a[1][0] +
            ' lakh</output><input type="range" min="5" max="30" value="' +
            a[1][0] +
            '"></label><label>To <output>₹' +
            a[1][1] +
            ' lakh</output><input type="range" min="5" max="30" value="' +
            a[1][1] +
            '"></label></div>'
          : '<div class="opts">' +
            s.o
              .map((o) => '<label><input type="checkbox" value="' + o + '"' + (a[at].includes(o) ? ' checked' : '') + '>' + o + '</label>')
              .join('') +
            '</div>') +
        '<footer>' +
        (at === 1 ? '' : '<small>Choose up to 3</small>') +
        (at ? '<button type="button" class="btn" data-g="-1">Previous</button>' : '') +
        '<button type="button" class="btn k" data-g="1"' +
        (ready() ? '' : ' disabled') +
        '>' +
        (at === 4 ? 'Finish' : 'Next') +
        '</button></footer></div></div>';
      if (focus) $('h3', app).focus({ preventScroll: true });
    }
    function result() {
      const open = 'I’m open to all',
        sc = cars
          .map((c) => {
            const y = [],
              no = [];
            let s = 0;
            const t = (ok, w, l) => {
              ok ? ((s += w), y.push(l)) : no.push(l);
            };
            a[0].forEach((l) => t(c.l.includes(l), 2, l));
            const m = c.p[0] <= a[1][1] && c.p[1] >= a[1][0];
            t(m, 5, '₹' + a[1][0] + '–' + a[1][1] + ' lakh');
            if (!a[2].includes(open)) t(a[2].includes(c.b), 5, a[2].includes(c.b) ? c.b : a[2].join(' or '));
            a[3].forEach((l) => t(c.f.includes(l), 1.5, l));
            if (!a[4].includes(open)) {
              const h = a[4].filter((e) => c.e.includes(e));
              t(h.length, 5, h.length ? h.join(', ') : a[4].join(' or '));
            }
            return { c, s, y, no };
          })
          .sort((x, y) => y.s - x.s)
          .slice(0, 2);
      app.innerHTML =
        head() +
        '<div class="res"><h3 tabindex="-1">' +
        (sc[0].no.length ? 'These two come closest to your answers.' : 'Based on your preferences, start with these two.') +
        '</h3><div class="cards">' +
        sc
          .map(
            ({ c, y, no }) =>
              '<div><img alt="' +
              c.n +
              '" src="' +
              IMG['hms-' + c.k] +
              '"><h4>' +
              c.n +
              '</h4><div class="tags">' +
              y.map((t) => '<span>' + t + '</span>').join('') +
              no.map((t) => '<span class="no">Not ' + t + '</span>').join('') +
              '</div></div>',
          )
          .join('') +
        '</div><div class="row-btn"><button type="button" class="btn" data-g="-1">Refine your choices</button><button type="button" class="btn k" data-r>Start again</button></div></div>';
      $('h3', app).focus({ preventScroll: true });
    }
    const show = (p) => {
      photo = p;
      $$('.pic-of img', app).forEach((i) => i.classList.toggle('on', i.dataset.p === p));
    };
    app.addEventListener('change', (e) => {
      const i = e.target;
      if (i.type !== 'checkbox') return;
      let v = a[at];
      const all = 'I’m open to all';
      if (i.checked) {
        if (i.value === all) v = [all];
        else {
          v = v.filter((x) => x !== all);
          if (v.length === 3) v.shift();
          v = [...v, i.value];
        }
        show((S[at].pic || {})[i.value] || S[at].d);
      } else v = v.filter((x) => x !== i.value);
      a[at] = v;
      $$('.opts input', app).forEach((x) => (x.checked = v.includes(x.value)));
      $('.btn.k', app).disabled = !v.length;
    });
    app.addEventListener('input', (e) => {
      if (e.target.type !== 'range') return;
      const [r, q] = $$('.rng input', app);
      if (+r.value > +q.value) (e.target === r ? q : r).value = e.target.value;
      a[1] = [+r.value, +q.value];
      $$('.rng output', app).forEach((o, i) => (o.textContent = '₹' + a[1][i] + ' lakh'));
      show(a[1][1] > 15 ? 'grandvitara' : a[1][1] > 10 ? 'xl6' : 'baleno');
    });
    app.addEventListener('click', (e) => {
      const g = e.target.closest('[data-g]');
      if (g) {
        at += +g.dataset.g;
        if (at < 5) photo = (a[at].length && (S[at].pic || {})[a[at].at(-1)]) || S[at].d;
        draw(1);
      } else if (e.target.closest('[data-r]')) {
        init();
        draw(1);
      }
    });
    init();
    draw();
  }

  /* ---- 55 degrees ---- */
  {
    const ex = $('#ex'),
      th = $('#th'),
      deg = $('#deg'),
      kit = $('.kit'),
      r = (v) => Math.round(v * 10) / 10;
    let tid;
    const draw = (t) => {
      const c = (t * Math.PI) / 180,
        tan = Math.tan(c),
        run = (h) => h / tan;
      deg.textContent = Math.round(t);
      const cx = 280,
        cy = 150,
        L = 205,
        x = Math.cos(c),
        y = Math.sin(c),
        A = 200 / Math.tan((55 * Math.PI) / 180);
      let g = '';
      for (let i = 0; i <= 560; i += 28) g += 'M' + i + ' 0V300';
      for (let i = 10; i <= 300; i += 28) g += 'M0 ' + i + 'H560';
      const arc = 62;
      ex.innerHTML =
        '<path d="' +
        g +
        '" stroke="#0000001f" fill="none"/><path d="M' +
        (cx - A / 2 - 34) +
        ' 50h68L' +
        (cx + A / 2 + 34) +
        ' 250h-68z" fill="#000"/><path d="M' +
        (cx + A / 2 - 8) +
        ' 50h16L' +
        (cx - A / 2 + 8) +
        ' 250h-16z" fill="#000"/><path d="M' +
        (cx - A / 2 - 52) +
        ' 50h104M' +
        (cx + A / 2 - 38) +
        ' 50h76M' +
        (cx - A / 2 - 38) +
        ' 250h76M' +
        (cx + A / 2 - 52) +
        ' 250h104" stroke="#000" stroke-width="6"/><path d="M' +
        cx +
        ' ' +
        cy +
        'H510" stroke="#1000ed" stroke-width="2" stroke-dasharray="5 6"/><path d="M' +
        r(cx - L * x) +
        ' ' +
        r(cy + L * y) +
        'L' +
        r(cx + L * x) +
        ' ' +
        r(cy - L * y) +
        '" stroke="#1000ed" stroke-width="5"/><path d="M' +
        (cx + arc) +
        ' ' +
        cy +
        'A' +
        arc +
        ' ' +
        arc +
        ' 0 0 0 ' +
        r(cx + arc * x) +
        ' ' +
        r(cy - arc * y) +
        '" stroke="#1000ed" stroke-width="5" fill="none"/>' +
        [1, -1]
          .map(
            (s) =>
              '<circle cx="' + r(cx + s * L * x) + '" cy="' + r(cy - s * L * y) + '" r="8" fill="#fff" stroke="#1000ed" stroke-width="4"/>',
          )
          .join('');
      const btn = (W, H, k, o) => {
        const u = Math.min(run(k), W * 0.42);
        return 'M' + r(u + o) + ' ' + o + 'H' + (W - o) + 'V' + (H - k) + 'L' + r(W - u - o) + ' ' + (H - o) + 'H' + o + 'V' + k + 'Z';
      };
      const u = Math.min(run(26), 130),
        im = Math.min(run(150), 225);
      const parts = [
        [
          'Primary button',
          '<svg viewBox="0 0 260 150"><path d="' +
            btn(260, 70, 26, 0) +
            '" transform="translate(0 78)" fill="#000"/><text x="130" y="121" fill="#fff" font-size="23" text-anchor="middle">Explore now</text></svg>',
        ],
        [
          'Secondary button',
          '<svg viewBox="0 0 260 150"><path d="' +
            btn(260, 70, 26, 1.5) +
            '" transform="translate(0 78)" fill="none" stroke="#000" stroke-width="2.5"/><text x="130" y="121" font-size="23" text-anchor="middle">Build your own</text></svg>',
        ],
        [
          'Panel edge',
          '<svg viewBox="0 0 260 150"><path d="M0 26H' +
            r(120) +
            'L' +
            r(120 + u) +
            ' 0H260V150H0Z" fill="#1000ed"/><text x="18" y="68" fill="#fff" font-size="24" font-weight="500">Smart Hybrid</text><text x="18" y="98" fill="#cfcdff" font-size="16">Perfect for urban driving</text><text x="18" y="130" fill="#fff" font-size="16">Explore</text></svg>',
        ],
        [
          'Photo crop',
          '<svg viewBox="0 0 260 150"><defs><clipPath id="cp"><path d="M' +
            r(im) +
            ' 0H260V150H0Z"/></clipPath></defs><image href="' +
            IMG['hms-xl6'] +
            '" x="-20" y="-10" width="330" height="168" preserveAspectRatio="xMidYMid slice" clip-path="url(#cp)"/></svg>',
        ],
      ];
      kit.innerHTML = parts.map((p) => '<figure>' + p[1] + '<figcaption>' + p[0] + '</figcaption></figure>').join('');
    };
    const to = (v, ms = 900) => {
      cancelAnimationFrame(tid);
      const a = +th.value,
        t0 = performance.now();
      if (calm.matches) {
        th.value = v;
        draw(v);
        return;
      }
      const f = (t) => {
        const k = clamp((t - t0) / ms, 0, 1),
          e = 1 - (1 - k) ** 4,
          z = a + (v - a) * e;
        th.value = z;
        draw(z);
        if (k < 1) tid = requestAnimationFrame(f);
      };
      tid = requestAnimationFrame(f);
    };
    th.oninput = () => {
      cancelAnimationFrame(tid);
      draw(+th.value);
    };
    $('.snap').onclick = () => to(55);
    draw(55);
    let done;
    new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !done && !calm.matches) {
          done = 1;
          setTimeout(() => to(32, 900), 700);
          setTimeout(() => to(76, 1100), 1700);
          setTimeout(() => to(55, 1000), 2900);
        }
      },
      { threshold: 0.5 },
    ).observe($('#system'));
  }

  /* ---------- type and icons ---------- */
  {
    const bend = $('.bend'),
      W = [300, 400, 500, 700];
    [...'Drive smarter'].forEach((c) => {
      const s = el('span', c === ' ' ? '\u00a0' : c);
      s.setAttribute('aria-hidden', 'true');
      bend.append(s);
    });
    const L = [...bend.children],
      near = (list, x, y, R, flat, fn) =>
        list.forEach((e) => {
          const q = e.getBoundingClientRect();
          fn(e, clamp(1 - Math.hypot(q.left + q.width / 2 - x, (q.top + q.height / 2 - y) * flat) / R, 0, 1));
        });
    bend.addEventListener('pointermove', (e) =>
      near(L, e.clientX, e.clientY, innerWidth * 0.14, 0.25, (s, k) => (s.style.fontWeight = W[Math.min(3, Math.floor(k * 4.2))])),
    );
    bend.addEventListener('pointerleave', () => L.forEach((s) => (s.style.fontWeight = '')));
    const grid = $('.icons'),
      weight = $('#iw');
    const paint = (q, k) => {
      q.style.fontWeight = Math.round(+weight.value + (700 - weight.value) * k);
      q.style.fontVariationSettings = '"FILL" 0,"GRAD" 200,"opsz" 40';
    };
    const G = DATA.icons.map((n) => {
      const q = el('button', n, 'ic');
      q.setAttribute('aria-label', n.replace(/_/g, ' '));
      let t;
      q.onclick = () => {
        G.forEach((x) => x.classList.remove('on'));
        q.classList.add('on');
        clearTimeout(t);
        t = setTimeout(() => q.classList.remove('on'), 1600);
      };
      grid.append(q);
      return q;
    });
    const all = () => {
      G.forEach((q) => paint(q, 0));
      weight.nextElementSibling.textContent = weight.value;
    };
    weight.oninput = all;
    all();
    let raf;
    grid.addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => near(G, e.clientX, e.clientY, 130, 1, paint));
    });
    grid.addEventListener('pointerleave', () => {
      cancelAnimationFrame(raf);
      all();
      G.forEach((q) => q.classList.remove('on'));
    });
  }
  /* ---------- brand words ---------- */
  {
    const w =
        'Formal,Premium,Classy,Monochromatic,Personalised experience,Automotive luxury,Innovative technology,Performance,Stylish,Pampering,Exclusive,Discerning,Lifestyle,Sophistication,Futuristic,Modern elegance,Harmonious,Urban'.split(
          ',',
        ),
      box = $('.words');
    let hold = 0,
      k = 0;
    const B = w.map((x, i) => {
      const b = el('button', x),
        on = () => {
          hold = performance.now() + 4000;
          light(i);
        };
      b.onpointerenter = b.onfocus = b.onclick = on;
      const li = document.createElement('li');
      li.append(b);
      box.append(li);
      return b;
    });
    const light = (i) => {
      k = i;
      B.forEach((b, n) => b.classList.toggle('on', n === i || n === (i + 7) % w.length || n === (i + 12) % w.length));
    };
    light(0);
    if (!calm.matches)
      setInterval(() => {
        if (performance.now() > hold) light((k + 1) % w.length);
      }, 1300);
  }
})();
