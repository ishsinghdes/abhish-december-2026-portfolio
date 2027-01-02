/* The stamp, landing cards, Me and gallery.
   Taken from V123: the look and behaviour are unchanged, only unused case-study code was removed. */

/* ---------- Cards, stamp transition, menu and tabs ---------- */
const portfolioCV = 'assets/ish-singh-cv.pdf?v=118';
const $ = (s) => document.querySelector(s),
  reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const projects = [
  {
    id: 'nexa',
    name: 'NEXA',
    group: 'frog',
    period: '2025',
    description: 'Maruti Suzuki digital experience',
    color: '#1700da',
    outcome: 'Reported: 06% higher engagement in the first month.',
    art: 'assets/cover-nexa.webp',
  },
  {
    id: 'arena',
    name: 'ARENA',
    group: 'frog',
    period: '2025',
    description: 'Maruti Suzuki digital experience',
    color: '#ff3914',
    outcome: 'ARENA traffic rose about 2.7% after launch.',
    art: 'assets/work/arena/cover.webp',
  },
  {
    id: 'crisis',
    name: 'Crisis Management',
    group: 'TCS',
    period: '2023',
    description: 'Risk dashboard',
    color: '#75101c',
    outcome: '',
    art: 'assets/work/crisis/cover.webp',
  },
  {
    id: 'telecom',
    name: 'Telecom Tracker',
    group: 'Independent design',
    period: '2026',
    description: 'Airtel · Prepaid mobile experience',
    color: '#650c32',
    outcome: '',
    art: 'assets/work/telecom/cover.webp',
  },
  {
    id: 'aspatal',
    name: 'Aspatal',
    group: 'AI-assisted',
    period: '2026',
    description: 'Hospital management system',
    color: '#087c60',
    outcome: '',
    art: 'assets/work/aspatal/cover.webp',
  },
  {
    id: 'money',
    name: 'Money.me',
    group: 'Independent',
    period: '2026',
    description: 'Personal finance dashboard',
    color: '#d6f92a',
    outcome: '',
    art: 'assets/work/money/cover.webp',
  },
  {
    id: 'bajaj',
    name: 'Bajaj Finserv',
    group: 'Portfolio project',
    period: '2026',
    description: 'Bill payment and reminders',
    color: '#6cece9',
    outcome: '',
    art: 'assets/work/bajaj/cover.webp',
  },
  {
    id: 'sio',
    name: 'SIO',
    group: 'Academic / design',
    period: '2021',
    description: 'The app for organising your shared information',
    color: '#087faf',
    outcome: '',
    art: 'assets/work/sio/cover.webp',
  },
  {
    id: 'car',
    name: 'Car Analytics',
    group: 'Independent',
    period: '2026',
    description: 'Vehicle telemetry dashboard',
    color: '#ffe654',
    outcome: '',
    art: 'assets/work/car/cover.webp',
  },
  {
    id: 'mr',
    name: 'MR/VR',
    group: 'Siemens',
    period: '2020–21',
    description: 'UX Research',
    color: '#ae95f4',
    outcome: '',
    art: 'assets/work/mr/cover.webp',
  },
  {
    id: 'audio',
    name: 'Audio Visualizer',
    group: 'Independent',
    period: '2026',
    description: 'Audio visualization project',
    color: '#65f4a2',
    outcome: '',
    art: 'assets/work/audio/cover.webp',
  },
  {
    id: 'bharat',
    name: 'Bharat Crypto',
    group: 'Independent',
    period: '2026',
    description: 'Made for India',
    color: '#f6a3d6',
    outcome: '',
    art: 'assets/work/bharat/cover.webp',
  },
  {
    id: 'contact',
    name: 'Ish Singh',
    group: 'Contact',
    period: '',
    description: 'Know me more',
    color: '#8b1710',
    outcome: '',
    art: 'assets/cover-me.webp',
  },
];

$('#stack').innerHTML = projects
  .map(
    (p, i) =>
      `<div class="slot" id="slot-${p.id}" style="z-index:${i + 1}"><button class="card" aria-label="${p.id === 'contact' ? 'Know Ish Singh — open Me' : 'Open ' + p.name}" data-id="${p.id}"  style="--color:${p.color};--edge:color-mix(in srgb,${p.color},black 13%)"><img class="cardArt" loading="eager" src="${p.art}" alt="" draggable="false"><span class="cardGlint" aria-hidden="true"></span></button></div>`,
  )
  .join('');
const cards = [...document.querySelectorAll('.card')];
cards.forEach((card, i) => {
  const img = card.querySelector('img');
  img.decoding = 'async';
  const ready = () => {
    img.style.transitionDelay = Math.min(i, 9) * 35 + 'ms';
    img.classList.add('ready');
  };
  if (img.decode)
    img.decode().then(ready, () => {
      if (img.complete && img.naturalWidth) ready();
      else img.addEventListener('load', ready, { once: true });
    });
  else if (img.complete) ready();
  else img.addEventListener('load', ready, { once: true });
});
let entered = false,
  opening = false,
  detailOpen = false,
  animating = false,
  raf = 0;
const rail = $('#rail');
rail.innerHTML = projects.map((p, i) => `<button aria-label="Jump to ${p.name}" data-index="${i}"></button>`).join('');
let entranceAnimations = [],
  lastScroll = 0,
  stretchTarget = 0,
  settleTimer = 0;
function cancelEntrance() {
  document.body.classList.remove('assembling');
  entranceAnimations.forEach((a) => a.cancel());
  entranceAnimations = [];
  animating = false;
}
// Local implosion and synchronized corner pop; no travelling particles.
function play(el, frames, options) {
  if (reduced) return Promise.resolve();
  const a = el.animate(frames, options);
  return a.finished.catch(() => {}).then(() => a.cancel());
}
// A local organic collapse, a black beat, then a local reformation.
function liquidLayer() {
  const layer = document.createElement('div');
  layer.className = 'liquidFlight';
  document.body.append(layer);
  return layer;
}
async function morph(layer, rect, reverse = false, art = null) {
  if (reduced) return;
  const cx = rect.left + rect.width / 2,
    cy = rect.top + rect.height / 2;
  const canvas = document.createElement('canvas'),
    d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * d;
  canvas.height = innerHeight * d;
  layer.append(canvas);
  const g = canvas.getContext('2d');
  const duration = art ? 340 : 210;
  const blue = !!art?.closest('.stampReverse');
  await new Promise((resolve) => {
    let start;
    function tick(now) {
      if (start === undefined) start = now;
      const u = Math.min(1, (now - start) / duration),
        t = reverse ? 1 - u : u;
      g.setTransform(d, 0, 0, d, 0, 0);
      g.clearRect(0, 0, innerWidth, innerHeight);
      // The stamp contracts inward into a rounded, red liquid mass. No particles or grid.
      const k = Math.min(1, t / 0.72),
        ease = k * k * (3 - 2 * k),
        fade = Math.max(0, 1 - Math.max(0, t - 0.77) / 0.23);
      const rx = art ? ((rect.width / 2) * (1 - ease) + 14 * ease) * fade : (rect.width / 2) * (1 - t),
        ry = art ? ((rect.height / 2) * (1 - ease) + 14 * ease) * fade : (rect.height / 2) * (1 - t);
      if (rx > 0.1 && ry > 0.1) {
        g.save();
        g.translate(cx, cy);
        g.beginPath();
        const round = Math.min(1, k * 2);
        for (let i = 0; i <= 120; i++) {
          const a = (i / 120) * Math.PI * 2,
            co = Math.cos(a),
            si = Math.sin(a),
            exp = 1 - 0.65 * (1 - round),
            r = 1 + Math.sin(a * 3 + t * 12) * 0.075 * Math.sin(k * Math.PI) + Math.cos(a * 5 - t * 8) * 0.035 * Math.sin(k * Math.PI);
          const x = Math.sign(co) * Math.pow(Math.abs(co), exp) * rx * r,
            y = Math.sign(si) * Math.pow(Math.abs(si), exp) * ry * r;
          if (i === 0) g.moveTo(x, y);
          else g.lineTo(x, y);
        }
        g.closePath();
        if (blue) {
          const tint = g.createLinearGradient(-rx, -ry, rx, ry);
          tint.addColorStop(0, '#fffef7');
          tint.addColorStop(0.48, '#e8efff');
          tint.addColorStop(1, '#7c9bd1');
          g.fillStyle = tint;
        } else g.fillStyle = art ? (t < 0.12 ? '#000' : '#b51f27') : '#cf202c';
        g.fill();
        if (art && t < 0.62) {
          g.clip();
          g.globalAlpha = Math.max(0, 1 - t / 0.62);
          g.drawImage(art, -rx, -ry, rx * 2, ry * 2);
        }
        g.restore();
      }
      if (u < 1) requestAnimationFrame(tick);
      else resolve();
    }
    requestAnimationFrame(tick);
  });
  canvas.remove();
}

let exitHome; // back to the stamp, defined further down
async function enter() {
  if (entered || opening) return;
  opening = true;
  entered = true;
  document.body.classList.add('transitioning');
  const home = $('#home'),
    intro = $('#intro'),
    art = stampArt(),
    main = $('#home main'),
    blue = !!art?.closest('.stampReverse');
  if (blue) tintDot();
  $('#enter').style.transform = 'none';
  $('#enter').style.setProperty('--shine', '0');
  const r = blue ? $('#enter').getBoundingClientRect() : art.getBoundingClientRect();
  const layer = liquidLayer();
  await morph(layer, r, false, art);
  intro.hidden = true;
  home.hidden = false;
  home.style.visibility = 'visible';
  main.style.visibility = 'hidden';
  window.scrollTo(0, 0);
  stack.scrollLeft = 0;
  stack.scrollTop = 0;
  lastScroll = 0;
  const dot = $('#brand .homeDot'),
    star = $('#menuBtn svg');
  document.body.classList.add('v38arrival');
  dot.style.visibility = 'hidden';
  star.style.visibility = 'hidden';
  layer.remove();
  dot.style.visibility = 'visible';
  await play(
    dot,
    [
      { transform: 'scale(0)', opacity: 0 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    { duration: 155, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'both' },
  );
  if (blue) releaseDot();
  star.style.visibility = 'visible';
  play(
    star,
    [
      { transform: 'scale(0)', opacity: 0 },
      { transform: 'scale(1)', opacity: 1 },
    ],
    { duration: 180, easing: 'ease-out', fill: 'both' },
  );
  document.body.classList.remove('transitioning', 'v38arrival');
  opening = false;
  showDestination('works');
  reveal();
}
function reveal() {
  cancelEntrance();
  const main = $('#home main');
  main.style.visibility = 'visible';
  if (reduced) {
    schedule();
    return;
  }
  animating = true;
  document.body.classList.add('assembling');
  const labels = [$('.worksHeading')];
  labels.forEach((el) => {
    el.style.visibility = 'visible';
  });
  cards.forEach((c, i) => {
    c.style.transform = 'none';
    const offset = Math.min(i, 8) * 22;
    entranceAnimations.push(
      c.animate(
        [
          {
            transform: desktop()
              ? `translate3d(${Math.max(70, innerWidth * 0.5 - i * 16)}px,0,-55px) rotateY(-20deg) scale(.96)`
              : `translate3d(0,${Math.max(70, innerHeight * 0.65 - i * 16)}px,-55px) rotateX(24deg) scale(.96)`,
            opacity: 0,
          },
          {
            offset: 0.73,
            transform: desktop() ? 'translate3d(-7px,0,0) rotateY(2deg)' : 'translate3d(0,-7px,0) rotateX(-2deg)',
            opacity: 1,
          },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 460, delay: offset, easing: 'cubic-bezier(.19,.83,.24,1)', fill: 'both' },
      ),
    );
  });
  Promise.all(entranceAnimations.map((a) => a.finished.catch(() => {}))).then(() => {
    if (opening || !entered) return;
    cancelEntrance();
    labels.forEach((el) => {
      el.style.visibility = 'visible';
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 230 });
    });
    schedule();
  });
}
function schedule() {
  if (!raf) raf = requestAnimationFrame(render);
}
let wave = 0,
  waveSpeed = 0,
  positions = [],
  lifts = [],
  lifted = -1,
  holdTimer = 0,
  pointerStart = null;
const stack = $('#stack'),
  desktop = () => matchMedia('(min-width:800px) and (min-height:540px)').matches;
let mode = matchMedia('(min-width:800px)').matches ? 'separate' : 'compact', // a phone starts with the stacked cards, a computer with the separated ones
  switching = false,
  activeIndex = 0;
function changeMode(next) {
  if (mode === next || opening || animating || switching) return;
  switching = true;
  document.body.classList.add('mode-switching');
  wakeLayouts();
  setLift(-1);
  const old = cards.map((c) => c.getBoundingClientRect());
  mode = next;
  $('#home').classList.toggle('separate', mode === 'separate');
  $('#compactMode').setAttribute('aria-pressed', mode === 'compact');
  $('#separateMode').setAttribute('aria-pressed', mode === 'separate');
  wave = waveSpeed = stretchTarget = 0;
  positions = [];
  lifts = [];
  cards.forEach((c) => (c.style.transform = 'none'));
  stack.scrollLeft = 0;
  stack.scrollTop = 0;
  lastScroll = 0;
  const as = cards.map((c, i) => {
    const r = c.getBoundingClientRect(),
      o = old[i];
    return c.animate([{ transform: `translate3d(${o.left - r.left}px,${o.top - r.top}px,0)` }, { transform: 'none' }], {
      duration: reduced ? 1 : 360,
      easing: 'cubic-bezier(.22,.8,.25,1)',
    });
  });
  Promise.all(as.map((a) => a.finished.catch(() => {}))).then(() => {
    wave = waveSpeed = stretchTarget = 0;
    switching = false;
    document.body.classList.remove('mode-switching');
    wakeLayouts();
    schedule();
  });
}
$('#compactMode').onclick = () => changeMode('compact');
$('#separateMode').onclick = () => changeMode('separate');

function setLift(i) {
  lifted = i;
  cards.forEach((c, j) => {
    c.classList.toggle('lifted', j === i);
    c.parentElement.classList.remove('liftedSlot');
  });
  schedule();
}
function render() {
  raf = 0;
  if (!entered || detailOpen || opening || animating || switching) return;
  waveSpeed += (stretchTarget - wave) * 0.075;
  waveSpeed *= 0.79;
  wave += waveSpeed;
  const horizontal = desktop(),
    scroll = horizontal ? stack.scrollLeft : stack.scrollTop,
    first = cards[0].parentElement.getBoundingClientRect(),
    pitch = horizontal ? first.width : first.height;
  activeIndex = Math.max(0, Math.min(cards.length - 1, Math.round(scroll / Math.max(1, pitch))));
  let moving = false;
  cards.forEach((c, i) => {
    const delta = i - activeIndex,
      bell = Math.exp((-delta * delta) / 4),
      target = wave * bell * 12 + Math.abs(wave) * delta * bell * (mode === 'separate' ? 35 : 21);
    positions[i] = (positions[i] || 0) + (target - (positions[i] || 0)) * 0.23;
    const ltarget = i === lifted ? 1 : 0;
    lifts[i] = (lifts[i] || 0) + (ltarget - (lifts[i] || 0)) * 0.19;
    let l = lifts[i],
      o = positions[i];
    if (Math.abs(l - ltarget) > 0.002 || Math.abs(o - target) > 0.05) moving = true;
    c.classList.toggle('firstFocus', i === activeIndex);
    const edge = mode === 'separate' ? Math.max(0, Math.min(1, Math.abs(wave) * 0.5)) : 0;
    let curl = edge * bell;
    c.style.transform = reduced
      ? 'none'
      : horizontal
        ? `translate3d(${o + l * 3}px,${-l * 13}px,0) rotateZ(${-l * 3}deg) rotateY(${wave * bell * 4}deg) scaleX(${1 + Math.abs(wave) * bell * 0.045 - curl * 0.025})`
        : `translate3d(${l * 13}px,${o - l * 3}px,0) rotateZ(${l * 3}deg) rotateX(${wave * bell * 4}deg) scaleY(${1 + Math.abs(wave) * bell * 0.07 - curl * 0.025})`;
  });
  if (moving || Math.abs(wave - stretchTarget) > 0.005 || Math.abs(waveSpeed) > 0.005 || positions.some((x) => Math.abs(x) > 0.1))
    schedule();
}
function scrollMotion(y) {
  stretchTarget = Math.max(-2.1, Math.min(2.1, (y - lastScroll) / 10));
  lastScroll = y;
  clearTimeout(settleTimer);
  settleTimer = setTimeout(() => {
    stretchTarget = 0;
    schedule();
  }, 95);
  schedule();
}
window.addEventListener(
  'scroll',
  () => {
    if (!desktop() && detailOpen) return;
  },
  { passive: true },
);
stack.addEventListener(
  'scroll',
  () => {
    scrollMotion(desktop() ? stack.scrollLeft : stack.scrollTop);
  },
  { passive: true },
);
window.addEventListener('resize', () => {
  lastScroll = desktop() ? stack.scrollLeft : stack.scrollTop;
  setLift(-1);
  schedule();
});
stack.addEventListener(
  'wheel',
  (e) => {
    if (desktop() && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      stack.scrollLeft += e.deltaY;
    }
  },
  { passive: false },
);
function jump(i) {
  const slot = cards[i]?.parentElement;
  if (!slot) return;
  if (desktop()) stack.scrollTo({ left: slot.offsetLeft - stack.firstElementChild.offsetLeft, behavior: reduced ? 'instant' : 'smooth' });
  else
    window.scrollTo({
      top: slot.getBoundingClientRect().top + scrollY - $('header').offsetHeight - 15,
      behavior: reduced ? 'instant' : 'smooth',
    });
}
function railJump(e) {
  const r = rail.getBoundingClientRect(),
    f = desktop() ? (e.clientX - r.left) / r.width : (e.clientY - r.top) / r.height;
  jump(Math.max(0, Math.min(cards.length - 1, Math.floor(f * cards.length))));
}
rail.addEventListener('pointerdown', (e) => {
  rail.setPointerCapture(e.pointerId);
  if (e.target.dataset.index !== undefined) jump(+e.target.dataset.index);
  else railJump(e);
});
rail.addEventListener('pointermove', (e) => {
  if (rail.hasPointerCapture(e.pointerId)) railJump(e);
});
rail.addEventListener('click', (e) => {
  if (e.detail === 0 && e.target.dataset.index) jump(+e.target.dataset.index);
});
cards.forEach((c, i) => {
  c.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse' && !animating) setLift(i);
  });
  c.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && lifted === i && !pointerStart) setLift(-1);
  });
  c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--gx', ((e.clientX - r.left) / r.width) * 100 + '%');
    c.style.setProperty('--gy', ((e.clientY - r.top) / r.height) * 100 + '%');
    if (pointerStart && Math.hypot(e.clientX - pointerStart.x, e.clientY - pointerStart.y) > 9) {
      clearTimeout(holdTimer);
      if (e.pointerType !== 'mouse') setLift(-1);
    }
  });
  c.addEventListener('pointerdown', (e) => {
    pointerStart = { x: e.clientX, y: e.clientY };
    if (e.pointerType !== 'mouse')
      holdTimer = setTimeout(() => {
        setLift(i);
      }, 220);
  });
  for (const type of ['pointerup', 'pointercancel'])
    c.addEventListener(type, () => {
      clearTimeout(holdTimer);
      pointerStart = null;
      if (lifted === i)
        setTimeout(() => {
          if (!detailOpen) setLift(-1);
        }, 120);
    });
  c.addEventListener('contextmenu', (e) => e.preventDefault());
});
$('#intro').addEventListener('click', (e) => {
  if (e.target === $('#intro')) enter();
});
document.addEventListener('keydown', (e) => {
  if (!entered && ['ArrowDown', 'PageDown', ' '].includes(e.key)) {
    e.preventDefault();
    enter();
  }
  if (e.key === 'Escape') closeMenu();
});
const backdrop = document.createElement('div');
backdrop.className = 'menuBackdrop';
backdrop.hidden = true;
document.body.append(backdrop);
let menuToken = 0,
  ballRaf = 0;
const menu = $('#menu'),
  ballCanvas = $('#menuBall');
function startBall() {
  cancelAnimationFrame(ballRaf);
  const close = $('#menuBtn');
  const cr = close.getBoundingClientRect(),
    mr = menu.getBoundingClientRect();
  let x = cr.left - mr.left + cr.width / 2,
    y = $('#closeMenu').offsetTop + cr.height / 2,
    vx = -3.8,
    vy = 1.4,
    rot = 0,
    last = 0,
    falling = true;
  const g = ballCanvas.getContext('2d');
  function step(t) {
    if (menu.hidden) return;
    let w = menu.clientWidth,
      h = menu.clientHeight,
      d = Math.min(devicePixelRatio || 1, 2),
      r = 13;
    if (ballCanvas.width !== Math.round(w * d) || ballCanvas.height !== Math.round(h * d)) {
      ballCanvas.width = Math.round(w * d);
      ballCanvas.height = Math.round(h * d);
    }
    let dt = 0.525 * Math.min(2, (t - last) / 16.67 || 1);
    last = t;
    if (falling) vy = Math.min(10, vy + 0.28 * dt);
    x += vx * dt;
    y += vy * dt;
    if (x < r || x > w - r) {
      x = Math.max(r, Math.min(w - r, x));
      vx = (x <= r ? 1 : -1) * (3.5 + Math.random() * 2.4);
      if (!falling) vy = Math.sign(vy || 1) * (3.5 + Math.random() * 2);
    }
    if (y > h - r) {
      y = h - r;
      falling = false;
      vy = -(4.8 + Math.random() * 1.9);
      vx = Math.sign(vx || 1) * (3.6 + Math.random() * 2.4);
    }
    if (y < r && vy < 0) {
      y = r;
      vy = 4.5 + Math.random() * 2;
      vx = Math.sign(vx || 1) * (3.6 + Math.random() * 2.4);
    }
    rot += vx * 0.018 * dt;
    g.setTransform(d, 0, 0, d, 0, 0);
    g.clearRect(0, 0, w, h);
    g.save();
    g.translate(x, y);
    g.rotate(rot);
    let grad = g.createRadialGradient(-5, -6, 0, 0, 0, r);
    grad.addColorStop(0, '#fff9b5');
    grad.addColorStop(0.5, '#ffd436');
    grad.addColorStop(1, '#c78a08');
    g.fillStyle = grad;
    g.beginPath();
    g.arc(0, 0, r, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#372406';
    for (let a of [-4, 4]) {
      g.beginPath();
      g.ellipse(a, -3, 1.2, 2, 0, 0, Math.PI * 2);
      g.fill();
    }
    g.strokeStyle = '#372406';
    g.lineWidth = 1.3;
    g.beginPath();
    g.arc(0, 1, 5, 0.15, Math.PI - 0.15);
    g.stroke();
    g.restore();
    if (!reduced) ballRaf = requestAnimationFrame(step);
  }
  ballRaf = requestAnimationFrame(step);
}
function closeMenu() {
  if (menu.hidden) return;
  const token = ++menuToken;
  menu
    .animate(
      [
        { transform: 'translateY(0)', opacity: 1 },
        { transform: 'translateY(-100%)', opacity: 0 },
      ],
      { duration: reduced ? 1 : 360, easing: 'cubic-bezier(.5,0,.8,.3)', fill: 'forwards' },
    )
    .finished.catch(() => {})
    .then(() => {
      if (token !== menuToken) return;
      menu.hidden = true;
      menu.getAnimations().forEach((a) => a.cancel());
      backdrop.hidden = true;
      document.body.style.overflow = '';
      cancelAnimationFrame(ballRaf);
      $('#menuBtn').focus({ preventScroll: true });
    });
}
$('#menuBtn').onclick = () => {
  ++menuToken;
  menu.hidden = false;
  backdrop.hidden = false;
  document.body.style.overflow = 'hidden';
  menu.animate(
    [
      { transform: 'translateY(-100%)', opacity: 0.6 },
      { transform: 'translateY(0)', opacity: 1 },
    ],
    { duration: reduced ? 1 : 470, easing: 'cubic-bezier(.2,.8,.2,1)' },
  );
  $('#closeMenu rect').animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(.25)' }], {
    duration: reduced ? 1 : 320,
    easing: 'cubic-bezier(.2,.8,.2,1)',
  });
  startBall();
  $('#closeMenu').focus({ preventScroll: true });
};
$('#closeMenu').onclick = () => {
  $('#closeMenu rect')
    .animate([{ transform: 'scaleY(.25)' }, { transform: 'scaleY(1)' }], { duration: reduced ? 1 : 250, fill: 'forwards' })
    .finished.then(() =>
      $('#closeMenu rect')
        .getAnimations()
        .forEach((a) => a.cancel()),
    );
  closeMenu();
};
backdrop.onclick = closeMenu;
$('#menuHome').onclick = () => {
  ++menuToken;
  menu.hidden = true;
  menu.getAnimations().forEach((a) => a.cancel());
  backdrop.hidden = true;
  document.body.style.overflow = '';
  cancelAnimationFrame(ballRaf);
  exitHome();
};
$('#menuLinks').innerHTML =
  `<details><summary>Experience</summary><details class="sub"><summary><b>frog / Capgemini Invent <span>– Interaction Designer II</span></b></summary><p>Jan 2024–Mar 2026 · Gurugram</p><ul><li>Led UX across the Maruti Suzuki ARENA website across mobile, tablet and desktop.</li><li>Designed NEXA vehicle discovery, comparison and dealer enquiry flows.</li><li>Redesigned dashboards and journeys for Maruti Suzuki Corporate and Parts & Accessories. Helped evaluate IndiGo’s mobile and web journeys using analytics.</li></ul></details><details class="sub"><summary><b>TCS Design Studio <span>– UI/UX Designer</span></b></summary><p>Jul 2021–Dec 2023 · Enterprise design, crisis management and risk intelligence.</p></details><details class="sub"><summary><b>Siemens <span>– UX Research Intern</span></b></summary><p>Jul 2020–May 2021 · Mixed reality and virtual reality UX research.</p></details></details><details><summary>Education</summary><details class="sub"><summary><b>IIT Delhi</b></summary><p>Master of Design · 2019–2021</p></details><details class="sub"><summary><b>Jamia Millia Islamia</b></summary><p>Bachelor of Architecture · 2014–2019</p></details></details><details><summary>Contact</summary><a href="#email" data-email>Email</a><a href="https://www.linkedin.com/in/ish-singh/" target="_blank" rel="noopener">LinkedIn ↗</a></details>`;

let cardPress = null;
stack.addEventListener(
  'pointerdown',
  (e) => {
    let c = e.target.closest('.card');
    cardPress = c ? { c, x: e.clientX, y: e.clientY, top: stack.scrollTop, left: stack.scrollLeft } : null;
  },
  { capture: true },
);
stack.addEventListener('pointercancel', () => (cardPress = null));
function activateProject(c) {
  if (detailOpen || !c) return;
  if (c.dataset.id === 'contact') {
    openMe(c);
    return;
  }
  const p = projects.find((p) => p.id === c.dataset.id);
  if (!p) return;
  visit(p.id, c);
}
stack.addEventListener('click', (e) => {
  let c = e.target.closest('.card');
  if (!c) return;
  if (
    e.detail !== 0 &&
    cardPress &&
    (Math.hypot(e.clientX - cardPress.x, e.clientY - cardPress.y) > 12 ||
      Math.abs(stack.scrollTop - cardPress.top) + Math.abs(stack.scrollLeft - cardPress.left) > 18)
  ) {
    cardPress = null;
    return;
  }
  cardPress = null;
  activateProject(c);
});
// two destinations, with layout controls independent from navigation.
const dock = $('#dock');
function selectDestination(page) {
  dock.dataset.destination = page;
  if (page === 'gallery') document.querySelectorAll('.archiveGrid img[loading=lazy]').forEach((i) => (i.loading = 'eager')); // so nothing is blank while you scroll
  hideTip();
  const home = $('#home');
  home.classList.toggle('me-view', page !== 'works');
  $('#emptyDestination').hidden = page !== 'gallery';
  $('#aboutDestination').hidden = page !== 'me';
  for (const [id, key] of [
    ['worksTab', 'works'],
    ['meTab', 'gallery'],
    ['aboutTab', 'me'],
  ])
    $('#' + id).setAttribute('aria-pressed', String(page === key));
  setLift(-1);
  if (page === 'gallery') requestAnimationFrame(layoutMosaic);
}
$('#worksTab').onclick = () => selectDestination('works');
$('#meTab').onclick = () => selectDestination('gallery');
$('#aboutTab').onclick = () => selectDestination('me');
// delayed project metadata, independent from the card artwork.
const tip = document.createElement('div');
tip.id = 'hoverInfo';
tip.setAttribute('role', 'tooltip');
document.body.append(tip);
let tipTimer = 0,
  tipPoint = { x: 0, y: 0 },
  tipCard = null;
let tipExpiry;
function hideTip() {
  clearTimeout(tipExpiry);
  clearTimeout(tipTimer);
  tip.classList.remove('visible');
  tipCard = null;
}
function placeTip() {
  const w = tip.offsetWidth,
    h = tip.offsetHeight;
  tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, tipPoint.x + 16)) + 'px';
  tip.style.top = Math.max(8, Math.min(innerHeight - h - 8, tipPoint.y + 18)) + 'px';
}
function armTip(c, e) {
  hideTip();
  if (c.dataset.id === 'contact') return;
  tipCard = c;
  tipPoint = { x: e.clientX, y: e.clientY };
  tipTimer = setTimeout(() => {
    if (tipCard !== c || opening || detailOpen || !menu.hidden || $('#home').classList.contains('me-view')) return;
    const p = projects.find((q) => q.id === c.dataset.id);
    if (!p) return;
    tip.replaceChildren();
    const strong = document.createElement('strong');
    strong.textContent = p.name;
    const year = document.createElement('small');
    year.textContent = p.period || '';
    tip.append(strong);
    if (p.period) tip.append(year);
    placeTip();
    tip.classList.add('visible');
    tipExpiry = setTimeout(() => tip.classList.remove('visible'), 2600);
  }, 850);
}
cards.forEach((c) => {
  c.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') armTip(c, e);
  });
  c.addEventListener('pointermove', (e) => {
    if (tipCard !== c) return;
    if (e.pointerType === 'touch' && Math.hypot(e.clientX - tipPoint.x, e.clientY - tipPoint.y) > 9) {
      hideTip();
      return;
    }
    tipPoint = { x: e.clientX, y: e.clientY };
    if (tip.classList.contains('visible')) placeTip();
  });
  c.addEventListener('pointerleave', hideTip);
  c.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse') armTip(c, e);
    else hideTip();
  });
  c.addEventListener('pointerup', hideTip);
  c.addEventListener('pointercancel', hideTip);
});
stack.addEventListener('scroll', hideTip, { passive: true });
$('#menuBtn').addEventListener('click', hideTip);
$('#brand').addEventListener('click', hideTip);
const archiveViewer = document.getElementById('archiveViewer');
document.querySelectorAll('.archiveImage').forEach(
  (btn) =>
    (btn.onclick = () => {
      const im = btn.querySelector('img');
      archiveViewer.querySelector('img').src = im.src;
      archiveViewer.querySelector('img').alt = im.alt;
      archiveViewer.querySelector('p').textContent = btn.closest('figure').querySelector('figcaption').innerText;
      archiveViewer.showModal();
    }),
);
archiveViewer.addEventListener('click', () => archiveViewer.close());

// Justified rows: preserve proportions, fill each row to its exact width.
const archiveGrid = $('.archiveGrid'),
  mosaicItems = Array.from(archiveGrid.querySelectorAll('.archiveTile,.archiveNote'));
let mosaicWidth = 0;
function tileRatio(el) {
  const im = el.querySelector('img'),
    v = el.querySelector('video');
  return im?.naturalWidth
    ? im.naturalWidth / im.naturalHeight
    : v?.videoWidth
      ? v.videoWidth / v.videoHeight
      : el.classList.contains('poster')
        ? 0.95
        : 1.5;
}
const galleryGroups = [
  { ids: [0] },
  { ids: [1] },
  { ids: [2, 3, 4] },
  { ids: [5, 6, 7, 8] },
  { ids: [9, 10, 11] },
  { ids: [12, 13, 14] },
  { ids: [15, 16] },
  { ids: [17, 18] },
  { ids: [19, 20, 21, 22] },
  { ids: [23, 24, 25, 26, 27] },
  { ids: [28, 29, 30] },
  { ids: [31, 32, 33, 34, 35] },
];
/* Gallery: a sideways strip on desktop, a narrow column on phones. */
function layoutMosaic() {
  if (archiveGrid.clientWidth < 40) return;
  const wide = desktop(),
    seen = new Set(),
    frag = document.createDocumentFragment();
  let n = 0;
  for (const g of galleryGroups)
    for (const i of g.ids) {
      const e = mosaicItems[i];
      if (!e || seen.has(e) || e.classList.contains('poster')) continue;
      seen.add(e);
      const ratio = tileRatio(e),
        k = n++ % 5;
      const h = wide ? Math.min(295, Math.max(135, innerHeight * [0.27, 0.2, 0.26, 0.31, 0.22][k])) * 0.85 : innerHeight * 0.29;
      const w = wide
        ? Math.min(innerWidth * 0.25, Math.max(110, h * ratio))
        : Math.min(innerWidth * [0.46, 0.35, 0.49, 0.4, 0.44][k], innerWidth - 86);
      e.style.width = w + 'px';
      e.style.height = Math.min(h, w / ratio) + 'px';
      frag.append(e);
    }
  archiveGrid.replaceChildren(frag);
  mosaicWidth = archiveGrid.clientWidth;
  if (wide) galleryFocus();
  else mobileFocus();
}

for (const el of mosaicItems) {
  const im = el.querySelector('img'),
    v = el.querySelector('video');
  if (im && !im.complete)
    im.addEventListener(
      'load',
      () => {
        if (!$('#emptyDestination').hidden) layoutMosaic();
      },
      { once: true },
    );
  if (v)
    v.addEventListener(
      'loadedmetadata',
      () => {
        if (!$('#emptyDestination').hidden) layoutMosaic();
      },
      { once: true },
    );
}
new ResizeObserver(() => {
  if (!$('#emptyDestination').hidden && Math.abs(archiveGrid.clientWidth - mosaicWidth) > 1) layoutMosaic();
}).observe(archiveGrid);

const topControls = $('#home header');
function updateControls() {
  const g = $('#emptyDestination');
  topControls.classList.toggle('scrolled', (!g.hidden ? g.scrollTop : desktop() ? stack.scrollLeft : stack.scrollTop) > 35);
}
stack.addEventListener('scroll', updateControls, { passive: true });
$('#emptyDestination').addEventListener('scroll', updateControls, { passive: true });
dock.addEventListener('click', () => requestAnimationFrame(updateControls));
// Touch previews: first tap lifts a sheet, second tap opens it; firm pressure can open immediately where available.
let previewTile = null;
document.querySelectorAll('.archiveImage').forEach((btn) => {
  const open = btn.onclick;
  let touch = false,
    firm = false;
  btn.addEventListener('pointerdown', (e) => {
    touch = e.pointerType === 'touch';
    firm = false;
  });
  btn.addEventListener('pointermove', (e) => {
    if (touch && e.pressure > 0.7) firm = true;
  });
  btn.onclick = (e) => {
    const tile = btn.closest('figure');
    if (touch && !firm && previewTile !== tile) {
      previewTile?.classList.remove('touchLift');
      previewTile = tile;
      tile.classList.add('touchLift');
      return;
    }
    previewTile?.classList.remove('touchLift');
    previewTile = null;
    open(e);
  };
});
document.addEventListener('pointerdown', (e) => {
  if (previewTile && !previewTile.contains(e.target)) {
    previewTile.classList.remove('touchLift');
    previewTile = null;
  }
});

// Contextual navigation hints; keyboard focus gets the same information.
const navTip = document.createElement('div');
navTip.id = 'navTip';
navTip.setAttribute('role', 'tooltip');
document.body.append(navTip);
const navHints = {
  worksTab: 'My Works · selected product projects',
  meTab: 'Gallery · visual design archive',
  aboutTab: 'Me · personal profile',
  compactMode: 'Stacked cards · compact deck',
  separateMode: 'Separated cards · full artwork',
  brand: 'Return to opening stamp',
  menuBtn: 'Open menu',
};
let navTimer, navExpiry;
function hideNavTip() {
  clearTimeout(navTimer);
  clearTimeout(navExpiry);
  navTip.classList.remove('on');
}
for (const [id, label] of Object.entries(navHints)) {
  const b = document.getElementById(id);
  if (!b) continue;
  b.removeAttribute('title');
  const show = () => {
    hideNavTip();
    navTimer = setTimeout(() => {
      navTip.textContent = label;
      const r = b.getBoundingClientRect();
      navTip.style.left = Math.max(6, Math.min(innerWidth - navTip.offsetWidth - 6, r.left + r.width / 2 - navTip.offsetWidth / 2)) + 'px';
      navTip.style.top = (r.top > innerHeight / 2 ? r.top - navTip.offsetHeight - 10 : r.bottom + 9) + 'px';
      navTip.classList.add('on');
      navExpiry = setTimeout(hideNavTip, 2600);
    }, 350);
  };
  b.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') show();
  });
  b.addEventListener('focus', show);
  for (const ev of ['pointerleave', 'blur', 'click']) b.addEventListener(ev, hideNavTip);
}

/* ---------- Card layout switch ---------- */
let layoutIdle = 0;
function wakeLayouts() {
  if (detailOpen || $('#home').hidden || dock.dataset.destination === 'gallery' || dock.dataset.destination === 'me') return;
  document.body.classList.add('layout-awake');
  clearTimeout(layoutIdle);
  layoutIdle = setTimeout(() => {
    if (document.querySelector('.viewModes').matches(':hover,:focus-within') || switching) {
      wakeLayouts();
      return;
    }
    document.body.classList.remove('layout-awake');
  }, 3000);
}
for (const name of ['pointermove', 'pointerdown', 'touchstart', 'scroll', 'wheel'])
  stack.addEventListener(name, wakeLayouts, { passive: true });
document.addEventListener(
  'pointermove',
  (e) => {
    if (e.clientX > innerWidth - 100 && e.clientY > innerHeight - 115) wakeLayouts();
  },
  { passive: true },
);
document.querySelector('.viewModes').addEventListener('pointerenter', wakeLayouts);
document.querySelector('.viewModes').addEventListener('focusin', wakeLayouts);
document.querySelector('.viewModes').addEventListener('pointerleave', wakeLayouts);
document.querySelector('.viewModes').addEventListener('focusout', wakeLayouts);

/* ---------- Posters ---------- */
for (const [i, title] of [
  [1, 'Space is a system.'],
  [18, 'Make. Test. Repeat.'],
  [28, 'Systems with soul.'],
]) {
  const e = mosaicItems[i];
  e.classList.add('cleanPoster');
  e.innerHTML = `<strong>${title}</strong><svg viewBox="0 0 300 180" aria-hidden="true"><g fill="none" stroke-width="15" stroke-linecap="round"><path d="M-20 120H75Q95 120 95 100V65Q95 45 115 45H320" stroke="#8b125e"/><path d="M40 200V145Q40 125 60 125H205Q225 125 225 105V-20" stroke="#ed4bac"/><path d="M-20 165H145Q165 165 165 145V85Q165 65 185 65H320" stroke="#fce5a4"/></g><g fill="#f6a6d6" stroke="#8b125e" stroke-width="4"><circle cx="95" cy="100" r="10"/><circle cx="165" cy="125" r="10"/><circle cx="225" cy="65" r="10"/></g></svg>`;
}
window.addEventListener('resize', () => {
  if (!$('#emptyDestination').hidden) layoutMosaic();
});
// Gallery: the wheel and mouse drag move the strip sideways on desktop.
{
  const node = $('#emptyDestination');
  node.addEventListener(
    'wheel',
    (e) => {
      if (!desktop() || e.ctrlKey) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? node.clientWidth : 1;
      node.scrollLeft += delta * unit;
      e.preventDefault();
      e.stopImmediatePropagation();
    },
    { capture: true, passive: false },
  );
  let drag = null,
    suppress = false;
  node.addEventListener('pointerdown', (e) => {
    if (!desktop() || e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,video,button')) return;
    drag = { id: e.pointerId, x: e.clientX, left: node.scrollLeft, moved: false };
    suppress = false;
  });
  window.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6) {
        drag.moved = true;
        suppress = true;
        node.classList.add('dragging');
        node.scrollLeft = drag.left - dx;
        e.preventDefault();
      }
    },
    { passive: false },
  );
  const finish = () => {
    if (!drag) return;
    drag = null;
    node.classList.remove('dragging');
    setTimeout(() => (suppress = false), 100);
  };
  window.addEventListener('pointerup', finish);
  window.addEventListener('pointercancel', finish);
  node.addEventListener(
    'click',
    (e) => {
      if (suppress) {
        e.preventDefault();
        e.stopImmediatePropagation();
        suppress = false;
      }
    },
    true,
  );
}
const galleryScroll = $('#emptyDestination');
let focusFrame = 0;
function galleryFocus() {
  if (!desktop() || galleryScroll.hidden) return;
  let best = null,
    d = Infinity;
  for (const e of archiveGrid.querySelectorAll('.archiveTile')) {
    const r = e.getBoundingClientRect(),
      dist = Math.abs(r.left + r.width / 2 - innerWidth / 2);
    if (dist < d) {
      d = dist;
      best = e;
    }
  }
  for (const e of archiveGrid.querySelectorAll('.archiveTile')) e.classList.toggle('galleryFocus', e === best);
}
galleryScroll.addEventListener(
  'scroll',
  () => {
    if (!desktop() || focusFrame) return;
    focusFrame = requestAnimationFrame(() => {
      focusFrame = 0;
      galleryFocus();
    });
  },
  { passive: true },
);
const contact = [...$('#menuLinks').children].find((e) => e.querySelector('summary')?.textContent === 'Contact');
if (contact) {
  const icons = [
    '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 10v6m0-8v.2m4 8v-6m0 3c0-4 5-4 5 0v3"/>',
    '<path d="M7 18c-3 0-4-2-4-5 0-2 1-4 3-5l1-3 4 2h2l4-2 1 3c2 1 3 3 3 5 0 3-1 5-4 5M9 20v-3m6 3v-3"/>',
    '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 11h6m-6 3h6m-6 3h4"/>',
  ];
  const values = [
    ['Email', '#email', '#f9d26b'],
    ['LinkedIn', 'https://www.linkedin.com/in/ish-singh/', '#9dc3fe'],
    ['GitHub', 'https://github.com/ishsinghdes', '#d2a9f7'],
    ['CV', portfolioCV, '#a5e0bf'],
  ];
  contact.querySelectorAll('a').forEach((a) => a.remove());
  const grid = document.createElement('div');
  grid.className = 'contactTiles';
  grid.innerHTML = values
    .map(
      ([label, url, c], i) =>
        `<a href="${url}"${url === '#email' ? ' data-email' : ' target="_blank" rel="noopener"'}><svg viewBox="0 0 24 24" style="color:${c}">${icons[i]}</svg><span>${label}</span></a>`,
    )
    .join('');
  contact.append(grid);
}

/* ---------- Stamp buttons ---------- */
function mobileFocus() {
  if (desktop() || galleryScroll.hidden) return;
  let best = null,
    d = Infinity;
  for (const e of archiveGrid.querySelectorAll('.archiveTile')) {
    const r = e.getBoundingClientRect(),
      v = Math.abs(r.top + r.height / 2 - innerHeight / 2);
    if (v < d) {
      d = v;
      best = e;
    }
  }
  for (const e of archiveGrid.querySelectorAll('.archiveTile')) e.classList.toggle('galleryFocus', e === best);
}
let mobileFrame = 0;
galleryScroll.addEventListener(
  'scroll',
  () => {
    if (desktop() || mobileFrame) return;
    mobileFrame = requestAnimationFrame(() => {
      mobileFrame = 0;
      mobileFocus();
    });
  },
  { passive: true },
);

/* ---------- Gallery captions ---------- */
const BEHANCE = 'https://www.behance.net/ishnishansingh';
for (const tile of mosaicItems) {
  if (!tile.classList.contains('archiveTile')) continue;
  let cap = tile.querySelector('figcaption');
  if (!cap) {
    cap = document.createElement('figcaption');
    tile.append(cap);
  }
  cap.querySelectorAll('a').forEach((a) => a.remove());
  const a = document.createElement('a');
  const name = cap.querySelector('strong')?.textContent.trim();
  const onBehance = ['INS Viraat', 'Helix Housing', 'Urban design', 'Apron design', 'Icarus Lamp', 'SIO', 'PITO'].includes(name);
  const id = { NEXA: 'nexa', ARENA: 'arena', Aspatal: 'aspatal', 'Car Analytics': 'car' }[name];
  if (!onBehance && !id) continue;
  a.href = id ? '#project/' + id : BEHANCE;
  a.textContent = id ? 'View project' : 'View on Behance';
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.addEventListener('click', (e) => e.stopPropagation());
  cap.append(a);
}
let destinationBusy = false;
const showDestination = selectDestination;

// Gallery entrance rolls to a randomized image; outgoing view fades in place.
let galleryRoll = 0;
selectDestination = function (page) {
  if (destinationBusy || dock.dataset.destination === page) return;
  destinationBusy = true;
  const old = dock.dataset.destination || 'works';
  cancelEntrance();
  galleryRoll++;
  const from = old === 'works' ? stack : old === 'gallery' ? galleryScroll : $('#aboutDestination');
  const to = page === 'works' ? stack : page === 'gallery' ? galleryScroll : $('#aboutDestination');
  const run = () => {
    cancelEntrance();
    showDestination(page);
    if (page === 'works') {
      reveal();
    } else if (!reduced) {
      to.animate(
        [
          { opacity: 0, transform: desktop() ? 'translateX(28px)' : 'translateY(28px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 320, easing: 'cubic-bezier(.19,.83,.24,1)' },
      );
    }
    if (page === 'gallery') {
      if (!reduced)
        to.animate(
          [
            { filter: 'brightness(.28)', opacity: 0.25 },
            { filter: 'brightness(1)', opacity: 1 },
          ],
          { duration: 800, easing: 'ease-out' },
        );
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const items = [...archiveGrid.querySelectorAll('.archiveTile')];
          if (!items.length) return;
          const horizontal = desktop(),
            max = horizontal
              ? galleryScroll.scrollWidth - galleryScroll.clientWidth
              : galleryScroll.scrollHeight - galleryScroll.clientHeight;
          const origin = max * 0.34,
            target = max * (0.44 + Math.random() * 0.12);
          const start = performance.now(),
            token = ++galleryRoll;
          function step(now) {
            if (token !== galleryRoll || galleryScroll.hidden) return;
            const t = reduced ? 1 : Math.min(1, (now - start) / 800),
              q = 1 - Math.pow(1 - t, 4);
            if (horizontal) galleryScroll.scrollLeft = origin + (target - origin) * q;
            else galleryScroll.scrollTop = origin + (target - origin) * q;
            if (t < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        }),
      );
    } else galleryRoll++;
    destinationBusy = false;
  };
  if (reduced) return run();
  const a = from.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 145, fill: 'forwards', easing: 'ease-in' });
  a.onfinish = () => {
    run();
    a.cancel();
  };
};
for (const event of ['pointerdown', 'wheel', 'touchstart']) galleryScroll.addEventListener(event, () => galleryRoll++, { passive: true });

/* ---------- Pull for a smiley ---------- */
/* Pull past the start of the cards and let go: a ball drops in, hits the first card,
   bounces around the page and falls out at the bottom. Pull again for another one. */
let pullStart = null,
  pullDistance = 0,
  ready = false,
  wheelPull = 0;
const FACE =
  '<svg viewBox="0 0 40 40"><defs><radialGradient id="ballSkin" cx=".33" cy=".28" r=".85"><stop offset="0" stop-color="#fff9b5"/><stop offset=".5" stop-color="#ffd436"/><stop offset="1" stop-color="#c78a08"/></radialGradient></defs><circle cx="20" cy="20" r="19" fill="url(#ballSkin)"/><g fill="#372406"><ellipse class="eye" cx="14" cy="15.5" rx="2" ry="3.2"/><ellipse class="eye" cx="26" cy="15.5" rx="2" ry="3.2"/><ellipse class="oh" cx="20" cy="26" rx="3.6" ry="4.4"/></g><path class="grin" d="M11.5 22.5a9 9 0 0 0 17 0" fill="none" stroke="#372406" stroke-width="2.4" stroke-linecap="round"/></svg>';
let skins = 0;
const newBall = () => {
  const b = document.createElement('div');
  b.className = 'smiley';
  b.setAttribute('aria-hidden', 'true');
  b.innerHTML = FACE.replaceAll('ballSkin', 'skin' + ++skins); // each ball needs its own gradient
  document.body.append(b);
  return b;
};
const peek = newBall(); // the one that looks in from the top while you pull
peek.hidden = true;

function eligible() {
  const atStart = desktop() ? stack.scrollLeft <= 1 : stack.scrollTop <= 1;
  return (
    entered && !detailOpen && !opening && !animating && !switching && dock.dataset.destination === 'works' && atStart && $('#menu').hidden
  );
}
const peekAt = () => ({ x: desktop() ? innerWidth * 0.22 : innerWidth / 2, y: -30 + Math.min(1, pullDistance / 95) * 62 });
function pull(d) {
  pullDistance = Math.max(0, Math.min(150, d * 0.36));
  ready = pullDistance >= 82;
  stack.style.translate = desktop() ? `${pullDistance}px 0` : `0 ${pullDistance}px`;
  const p = peekAt();
  peek.hidden = reduced || pullDistance < 8;
  peek.classList.toggle('ready', ready);
  peek.style.transform = `translate(${p.x}px,${p.y}px) rotate(${pullDistance * 1.6 - 130}deg)`;
}
function resetPull() {
  clearTimeout(wheelPull);
  pullStart = null;
  if (!pullDistance) return;
  stack.animate([{ translate: stack.style.translate || '0 0' }, { translate: '0 0' }], {
    duration: 420,
    easing: 'cubic-bezier(.2,1.5,.4,1)',
  });
  stack.style.translate = '';
  pullDistance = 0;
  ready = false;
  peek.hidden = true;
}
function letGo() {
  const p = peekAt(),
    drop = ready && eligible() && !reduced;
  resetPull();
  if (drop) dropBall(p);
}

/* Physics: gravity, walls, and the top edge of every card and of the dock. */
const balls = [];
let ballLoop = 0,
  ballTime = 0;
function dropBall({ x, y }) {
  if (balls.length > 11) return;
  const el = newBall();
  balls.push({
    el,
    x,
    y,
    r: el.offsetWidth / 2,
    vx: 0,
    vy: 60,
    spin: 20,
    turn: 0,
    squash: 0,
    hits: 0,
    seen: new Map(),
    born: performance.now(),
  });
  if (!ballLoop) {
    ballTime = performance.now();
    ballLoop = requestAnimationFrame(moveBalls);
  }
}
const nudge = (el, side, power) =>
  el.animate(
    [
      { translate: '0 0', rotate: '0deg' },
      { translate: `0 ${3.5 + power * 4}px`, rotate: `${side * (0.6 + power)}deg`, offset: 0.22, easing: 'ease-out' },
      { translate: `0 ${-1.5 - power}px`, rotate: `${side * -0.4}deg`, offset: 0.55 },
      { translate: '0 0', rotate: '0deg' },
    ],
    { duration: 520, easing: 'ease-in-out' },
  );
function moveBalls(now) {
  const dt = Math.min(0.032, (now - ballTime) / 1000) || 0.016;
  ballTime = now;
  const solid =
    detailOpen || dock.dataset.destination !== 'works' || opening
      ? []
      : [...cards, dock]
          .map((el) => [el, el.getBoundingClientRect()])
          .filter(([, r]) => r.width && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth);
  for (const b of [...balls]) {
    const before = b.y + b.r;
    b.vy += 2300 * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.x < b.r || b.x > innerWidth - b.r) {
      b.x = Math.max(b.r, Math.min(innerWidth - b.r, b.x));
      b.vx *= -0.86;
      b.spin = -b.spin * 0.8;
    }
    const tired = b.hits >= 8 || now - b.born > 6500;
    if (b.vy > 0 && !tired)
      for (const [el, r] of solid) {
        const top = r.top,
          count = b.seen.get(el) || 0;
        if (count > 1 || b.x < r.left - b.r * 0.4 || b.x > r.right + b.r * 0.4 || before > top + 14 || b.y + b.r < top) continue;
        const power = Math.min(1, b.vy / 1500),
          side = Math.max(-1, Math.min(1, ((b.x - r.left) / r.width - 0.5) * 2));
        b.y = top - b.r;
        b.vy = -Math.max(b.hits ? 420 : 760, b.vy * 0.66) * (0.85 + Math.random() * 0.3);
        b.vx = (b.hits ? b.vx * 0.55 : 0) + (Math.random() < 0.5 ? -1 : 1) * (140 + Math.random() * 330);
        if (desktop() && !b.hits) b.vx = Math.abs(b.vx) + 160;
        b.spin = b.vx * 1.5;
        b.squash = 1;
        b.hits++;
        b.seen.set(el, count + 1);
        nudge(el, side, power);
        b.el.classList.add('ouch');
        clearTimeout(b.face);
        b.face = setTimeout(() => b.el.classList.remove('ouch'), 260);
        if (b.hits === 1) navigator.vibrate?.(9);
        break;
      }
    b.turn += b.spin * dt;
    b.squash *= Math.exp(-dt * 13);
    b.el.style.transform = `translate(${b.x}px,${b.y}px) scale(${1 + b.squash * 0.28},${1 - b.squash * 0.3}) rotate(${b.turn}deg)`;
    if (b.y > innerHeight + b.r * 2) {
      b.el.remove();
      balls.splice(balls.indexOf(b), 1);
    }
  }
  ballLoop = balls.length ? requestAnimationFrame(moveBalls) : 0;
}

stack.addEventListener(
  'touchstart',
  (e) => {
    if (!desktop() && eligible()) {
      pullStart = e.touches[0].clientY;
      pullDistance = 0;
    }
  },
  { passive: true },
);
stack.addEventListener(
  'touchmove',
  (e) => {
    if (pullStart === null) return;
    const d = e.touches[0].clientY - pullStart;
    if (d > 0 && stack.scrollTop <= 1) {
      if (e.cancelable) e.preventDefault();
      pull(d);
    } else if (d < 0) resetPull();
  },
  { passive: false },
);
stack.addEventListener('touchend', () => pullStart !== null && letGo(), { passive: true });
stack.addEventListener('touchcancel', resetPull, { passive: true });
stack.addEventListener(
  'wheel',
  (e) => {
    const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (!eligible() || d >= 0) return void (pullDistance && resetPull());
    e.preventDefault();
    pull(pullDistance / 0.36 + Math.abs(d) * 0.8);
    clearTimeout(wheelPull);
    wheelPull = setTimeout(letGo, 170);
  },
  { passive: false },
);
for (const name of ['blur', 'resize']) window.addEventListener(name, resetPull);

/* ---------- Entering and leaving the stamp ---------- */
(() => {
  const intro = document.querySelector('#intro'),
    button = document.querySelector('#enter'),
    original = enter;
  let busy = false;
  const mobile = () => matchMedia('(max-width:799px), (max-height:539px), (pointer:coarse)').matches;
  function finish(destination = 'works') {
    document.querySelectorAll('.liquidFlight').forEach((n) => n.remove());
    const home = $('#home'),
      main = $('#home main');
    intro.hidden = true;
    home.hidden = false;
    home.style.visibility = 'visible';
    main.style.visibility = 'visible';
    for (const n of [$('.homeDot'), $('#menuBtn svg')]) if (n) n.style.visibility = 'visible';
    entered = true;
    opening = false;
    document.body.classList.remove('transitioning', 'v38arrival');
    stack.scrollTop = 0;
    stack.scrollLeft = 0;
    lastScroll = 0;
    try {
      showDestination(destination);
      reveal();
    } catch (e) {
      main.style.visibility = 'visible';
      cards.forEach((c) => {
        c.style.opacity = '1';
        c.style.transform = 'none';
      });
      console.warn('Entry animation skipped', e);
    }
  }
  /* quiet: the stamp is already out of sight (ticket.js), so nothing has to melt away */
  async function safeEnter(destination = 'works', quiet = false) {
    if (busy || entered || opening) return;
    busy = true;
    try {
      if (quiet || (mobile() && !stampIsBlue())) {
        opening = true;
        const art = button;
        if (art?.animate && !reduced) {
          const a = art.animate(
            [
              { opacity: 1, scale: 1 },
              { opacity: 0, scale: 0.85 },
            ],
            { duration: 180, fill: 'none' },
          );
          await Promise.race([a.finished.catch(() => {}), new Promise((r) => setTimeout(r, 250))]);
        }
        finish(destination);
      } else {
        await Promise.race([original(), new Promise((_, reject) => setTimeout(() => reject(new Error('Entry timeout')), 1800))]);
        if (destination === 'me') showDestination('me');
      }
    } catch (e) {
      finish(destination);
    } finally {
      busy = false;
      opening = false;
    }
  }
  enter = safeEnter;
})();
(() => {
  // Preserve the actual live DOM and scroll state instead of rebuilding My Works when the stamp closes.
  const originalEntry = enter;
  let suspended = null;
  const intro = $('#intro'),
    home = $('#home');
  function animate(n, keyframes, ms) {
    if (reduced || !n.animate) return Promise.resolve();
    return n.animate(keyframes, { duration: ms, easing: 'cubic-bezier(.2,.8,.2,1)' }).finished.catch(() => {});
  }
  exitHome = async function () {
    if (opening || !entered) return;
    opening = true;
    hideTip();
    resetPull();
    cancelEntrance();
    const dest = dock.dataset.destination || 'works',
      view = dest === 'gallery' ? galleryScroll : dest === 'me' ? $('#aboutDestination') : stack;
    suspended = { view, x: view.scrollLeft, y: view.scrollTop };
    const nodes =
      dest === 'works'
        ? cards.filter((c) => {
            const r = c.getBoundingClientRect();
            return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;
          })
        : [view];
    const outgoing = [];
    if (!reduced) {
      for (const [i, n] of nodes.entries()) {
        const r = n.getBoundingClientRect(),
          t = getComputedStyle(n).transform;
        outgoing.push(
          n.animate(
            [
              { opacity: 1, translate: '0 0', transform: t },
              { opacity: 0, translate: desktop() ? `${innerWidth - r.left + 40}px 0` : `0 ${innerHeight - r.top + 40}px`, transform: t },
            ],
            { duration: 300, delay: Math.min(i, 8) * 18, fill: 'forwards', easing: 'cubic-bezier(.4,0,.65,1)' },
          ),
        );
      }
      await Promise.all(outgoing.map((a) => a.finished.catch(() => {})));
    }
    home.hidden = true;
    for (const a of outgoing) a.cancel();
    intro.hidden = false;
    await animate(
      $('#enter'),
      [
        { opacity: 0, transform: 'scale(.88)' },
        { opacity: 1, transform: 'scale(1)' },
      ],
      260,
    );
    entered = false;
    opening = false;
  };
  enter = async function (destination = 'works', quiet = false) {
    if (!suspended) return originalEntry(destination, quiet);
    if (opening || entered) return;
    opening = true;
    const state = suspended;
    suspended = null;
    const blue = stampIsBlue() && !quiet;
    let layer = null;
    if (blue && !reduced) {
      tintDot();
      layer = liquidLayer();
      await morph(layer, $('#enter').getBoundingClientRect(), false, stampArt());
    } else
      await animate(
        $('#enter'),
        [
          { opacity: 1, transform: 'scale(1)' },
          { opacity: 0, transform: 'scale(.88)' },
        ],
        180,
      );
    intro.hidden = true;
    home.hidden = false;
    layer?.remove();
    home.style.visibility = 'visible';
    $('#home main').style.visibility = 'visible';
    entered = true;
    state.view.scrollLeft = state.x;
    state.view.scrollTop = state.y;
    opening = false;
    if (blue) {
      const dot = $('#brand .homeDot');
      if (!reduced)
        await play(
          dot,
          [
            { transform: 'scale(0)', opacity: 0 },
            { transform: 'scale(1)', opacity: 1 },
          ],
          { duration: 155, easing: 'ease-out', fill: 'both' },
        );
      releaseDot();
    }
    await animate(state.view, [{ opacity: 0 }, { opacity: 1 }], 220);
    schedule();
  };
  $('#brand').onclick = () => exitHome();
})();
(() => {
  const root = document.getElementById('menuLinks');
  if (root) {
    const items = [...root.children].filter((x) => x.tagName === 'DETAILS');
    const states = new Map();
    for (const d of items) {
      const summary = d.querySelector(':scope > summary');
      const body = document.createElement('div');
      body.className = 'v61accordionBody';
      for (const n of [...d.childNodes]) if (n !== summary) body.append(n);
      d.append(body);
      const state = { d, summary, body, open: d.open, anim: null };
      states.set(d, state);
      summary.setAttribute('aria-expanded', String(d.open));
      summary.addEventListener('click', (e) => {
        e.preventDefault();
        const next = !state.open;
        for (const s of states.values()) if (s !== state && s.open) change(s, false);
        change(state, next);
      });
    }
    function change(s, open) {
      const { d, body, summary } = s;
      const start = d.open ? body.getBoundingClientRect().height : 0;
      s.anim?.cancel();
      s.open = open;
      summary.setAttribute('aria-expanded', String(open));
      if (open) d.open = true;
      body.style.height = 'auto';
      const end = open ? body.scrollHeight : 0;
      body.style.height = start + 'px';
      const finish = () => {
        if (!s.open) d.open = false;
        body.style.height = '';
        s.anim = null;
      };
      if (reduced) {
        finish();
        return;
      }
      const a = body.animate(
        [
          { height: start + 'px', opacity: start ? 1 : 0 },
          { height: end + 'px', opacity: open ? 1 : 0 },
        ],
        { duration: 280, easing: 'cubic-bezier(.22,.7,.25,1)', fill: 'forwards' },
      );
      s.anim = a;
      a.onfinish = () => {
        if (s.anim !== a) return;
        a.cancel();
        finish();
      };
    }
  }
})();
(() => {
  let busy = false,
    frame = 0;
  const axis = () =>
    desktop() ? ['scrollLeft', 'scrollWidth', 'clientWidth', 'offsetLeft'] : ['scrollTop', 'scrollHeight', 'clientHeight', 'offsetTop'];
  function recycle() {
    if (busy || galleryScroll.hidden || !archiveGrid.children.length) return;
    const [pos, total, view, offset] = axis(),
      size = galleryScroll[view],
      max = galleryScroll[total] - size;
    if (max < size * 2) return;
    let x = galleryScroll[pos];
    if (x > size * 0.65 && x < max - size * 0.65) return;
    busy = true;
    try {
      const prepend = x <= size * 0.65;
      for (
        let i = 0;
        i < archiveGrid.children.length &&
        (prepend ? galleryScroll[pos] < size * 1.15 : galleryScroll[pos] > galleryScroll[total] - size * 2.15);
        i++
      ) {
        const anchor = prepend ? archiveGrid.firstElementChild : archiveGrid.children[1];
        if (!anchor) break;
        const before = anchor[offset],
          at = galleryScroll[pos];
        if (prepend) archiveGrid.prepend(archiveGrid.lastElementChild);
        else archiveGrid.append(archiveGrid.firstElementChild);
        galleryScroll[pos] = at + anchor[offset] - before;
      }
    } finally {
      busy = false;
    }
    if (desktop()) galleryFocus();
    else mobileFocus();
  }
  galleryScroll.addEventListener(
    'scroll',
    () => {
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          recycle();
        });
    },
    { passive: true },
  );
})();

/* ---------- The stamp ---------- */
(() => {
  const art = document.querySelector('#enter'),
    intro = document.querySelector('#intro');
  const frontImage = art.querySelector('img');
  const reverseImage = document.createElement('img');
  reverseImage.fetchPriority = 'low';
  reverseImage.src = 'assets/stamp-back.webp';
  reverseImage.alt = 'Ish Singh — Based in India, designing for the world; engraved lion standing on a globe';
  reverseImage.draggable = false;
  frontImage.draggable = false;
  const tilt = document.createElement('span'),
    turn = document.createElement('span');
  tilt.className = 'stampTilt';
  turn.className = 'stampTurn';
  for (const [img, reverse] of [
    [frontImage, false],
    [reverseImage, true],
  ]) {
    const face = document.createElement('span'),
      glint = document.createElement('span');
    face.className = 'stampFace' + (reverse ? ' stampReverse' : '');
    glint.className = 'stampGlint';
    glint.style.setProperty('--face-mask', `url("${img.src}")`);
    face.append(img, glint);
    turn.append(face);
  }
  tilt.append(turn);
  art.append(tilt);
  art.setAttribute('aria-label', 'Flip postage stamp');
  art.setAttribute(
    'aria-description',
    'Slide across the stamp to open its strips. Click, tap or scroll over it to flip it. Select Portfolio or the black background to continue.',
  );
  art.setAttribute('aria-pressed', 'false');
  let angle = 0,
    held = null,
    frame = 0,
    last = 0,
    wheelTime = 0,
    ignoreClick = 0;
  const neutral = { x: 0, y: 0, rx: 0, ry: 0, s: 1, gx: 50, gy: 50, l: 0 };
  let current = { ...neutral },
    target = { ...neutral };
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  function render(t) {
    const dt = last ? Math.min(40, t - last) : 16;
    last = t;
    const a = reduced ? 1 : 1 - Math.exp(-dt / 85);
    let moving = false;
    for (const k of Object.keys(current)) {
      current[k] += (target[k] - current[k]) * a;
      if (Math.abs(target[k] - current[k]) > 0.003) moving = true;
      else current[k] = target[k];
    }
    for (const [k, v] of Object.entries({
      '--sx': current.x + 'px',
      '--sy': current.y + 'px',
      '--rx': current.rx + 'deg',
      '--ry': current.ry + 'deg',
      '--ss': current.s,
      '--gx': current.gx + '%',
      '--gy': current.gy + '%',
      '--light': current.l,
    }))
      tilt.style.setProperty(k, v);
    if (moving) frame = requestAnimationFrame(render);
    else {
      frame = 0;
      last = 0;
    }
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(render);
  }
  function aim(e) {
    const r = art.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const gx = clamp(((e.clientX - r.left) / r.width) * 100, 0, 100),
      gy = clamp(((e.clientY - r.top) / r.height) * 100, 0, 100);
    target = {
      x: held ? clamp((e.clientX - held.x) * 0.12, -15, 15) : 0,
      y: held ? clamp((e.clientY - held.y) * 0.12, -15, 15) : 0,
      rx: reduced ? 0 : (50 - gy) * 0.18,
      ry: reduced ? 0 : (gx - 50) * 0.22,
      s: reduced ? 1 : held ? 0.99 : 1.012,
      gx,
      gy,
      l: 1,
    };
    wake();
  }
  function rest() {
    target = { ...neutral, gx: current.gx, gy: current.gy };
    wake();
  }
  window.stampLean = { aim, rest }; // the ticket leans with the stamp
  function flip(direction = 1) {
    angle += direction * 180;
    turn.style.setProperty('--flip', angle + 'deg');
    art.setAttribute('aria-pressed', String(Math.abs(angle / 180) % 2 === 1));
  }
  art.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || held) return;
    held = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now() };
    art.setPointerCapture?.(e.pointerId);
    aim(e);
  });
  art.addEventListener(
    'pointermove',
    (e) => {
      if (held?.id === e.pointerId || (!held && e.pointerType === 'mouse')) aim(e);
    },
    { passive: true },
  );
  art.addEventListener('pointerup', (e) => {
    if (held?.id !== e.pointerId) return;
    const dx = e.clientX - held.x,
      dy = e.clientY - held.y;
    const quick = performance.now() - held.t < 400;
    held = null;
    ignoreClick = performance.now() + 500;
    // on the strips a drag plays with them, so there only a short tap turns the stamp over
    if (stampIsBlue() ? Math.hypot(dx, dy) < 15 || Math.abs(dx) > 35 || Math.abs(dy) > 35 : Math.hypot(dx, dy) < 15 && quick)
      flip(Math.abs(dx) > 35 ? Math.sign(dx) : 1);
    art.blur(); // the outline is for people who use the keyboard
    rest();
  });
  for (const name of ['pointercancel', 'lostpointercapture'])
    art.addEventListener(name, () => {
      if (held) {
        held = null;
        rest();
      }
    });
  art.addEventListener('pointerleave', () => {
    if (!held) rest();
  });
  art.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (performance.now() - wheelTime < 850) return;
      wheelTime = performance.now();
      flip(Math.sign(e.deltaX || e.deltaY) || 1);
      aim(e);
    },
    { passive: false },
  );
  art.onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.detail === 0 || performance.now() > ignoreClick) flip();
  };
  art.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      flip();
    }
  });
  intro.addEventListener(
    'click',
    (e) => {
      if (e.target === intro) {
        held = null;
        rest();
      }
    },
    true,
  );
  // Reset to the front only when a new landing visit begins, not on ordinary flips.
  new MutationObserver(() => {
    if (!intro.hidden) {
      angle = 0;
      turn.style.transition = 'none';
      turn.style.setProperty('--flip', '0deg');
      art.setAttribute('aria-pressed', 'false');
      requestAnimationFrame(() => requestAnimationFrame(() => turn.style.removeProperty('transition')));
      rest();
    }
  }).observe(intro, { attributes: true, attributeFilter: ['hidden'] });
  const dimensions = {
    'cover-nexa.webp': [760, 475],
    'cover-me.webp': [1585, 992],
    'me-portrait.webp': [960, 601],
    'stamp-back.webp': [750, 1050],
    'me-face.webp': [402, 402],
    'gallery-geodesic-dome-settlement.webp': [960, 594],
    'gallery-exterior-perspective.webp': [960, 470],
    'gallery-ramp-circulation.webp': [960, 446],
    'gallery-emergency-access.webp': [960, 529],
    'gallery-waterfront-masterplan.webp': [960, 679],
    'gallery-site-plan.webp': [817, 960],
    'gallery-exploded-axonometric.webp': [960, 679],
    'gallery-flight-deck-plan.webp': [960, 679],
    'gallery-residential-tower.webp': [678, 960],
    'gallery-landscape-design.webp': [960, 679],
    'gallery-apartment-typologies.webp': [960, 679],
    'gallery-public-plaza.webp': [960, 841],
    'gallery-street-transformation.webp': [960, 753],
    'gallery-shared-street.webp': [960, 762],
    'gallery-coffee-vendor.webp': [960, 643],
    'gallery-kiosk-design.webp': [960, 540],
    'gallery-wearable-storage.webp': [404, 316],
    'gallery-product-assembly.webp': [960, 935],
    'gallery-fabrication.webp': [960, 887],
    'gallery-mechanical-aperture.webp': [960, 903],
    'gallery-lighting-design.webp': [960, 684],
    'gallery-brand-heritage.webp': [960, 483],
    'gallery-colour-system.webp': [786, 960],
    'gallery-heuristic-evaluation.webp': [960, 467],
    'gallery-hospital-management.webp': [960, 493],
    'gallery-vehicle-telemetry.webp': [960, 594],
    'gallery-shared-media.webp': [810, 559],
    'gallery-authentication-and-media-organization.webp': [960, 820],
    'gallery-brand-identity.webp': [960, 520],
    'gallery-onboarding.webp': [960, 537],
    'gallery-interview-completion.webp': [960, 601],
  };
  const seen = new WeakMap();
  const sourceKey = (src) => src.split('/').pop()?.split(/[?#]/)[0];
  function prepare(img) {
    const src = img.getAttribute('src') || '';
    if (!src || seen.get(img) === src) return;
    seen.set(img, src);
    const size = dimensions[sourceKey(src)];
    if (size && (!img.hasAttribute('width') || !img.hasAttribute('height')) && (!img.style.aspectRatio || img.style.aspectRatio === 'auto'))
      img.style.aspectRatio = `auto ${size[0]} / ${size[1]}`;
    if (img.complete && img.naturalWidth) {
      img.classList.remove('v69Loading');
      return;
    }
    img.classList.remove('v69Loaded');
    img.classList.add('v69Loading');
    const finish = () => {
      if (seen.get(img) !== src || img.getAttribute('src') !== src) return;
      img.classList.remove('v69Loading');
      if (img.naturalWidth) img.classList.add('v69Loaded');
    };
    img.addEventListener('load', finish, { once: true });
    img.addEventListener('error', finish, { once: true });
    if (img.complete) finish();
  }
  function scan(node) {
    if (node.nodeType !== 1) return;
    if (node.matches('img')) prepare(node);
    node.querySelectorAll('img').forEach(prepare);
  }
  scan(document.body);
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'attributes') prepare(r.target);
      else r.addedNodes.forEach(scan);
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });
})();

/* ---------- Contact card opens Me ---------- */
let openingMe = false;
async function openMe(card) {
  if (openingMe) return;
  hideTip();
  const hero = document.querySelector('#meDashboard .meHero'),
    dashboard = document.querySelector('#meDashboard'),
    tab = document.querySelector('#aboutTab'),
    dest = document.querySelector('#aboutDestination');
  if (!hero || !tab) return;
  const art = card.querySelector('.cardArt'),
    r = art?.getBoundingClientRect();
  const go = () => {
    dashboard.classList.add('v100-contact-stable');
    if (hero.getAttribute('aria-expanded') === 'true') hero.click();
    tab.click();
    dest.scrollTop = 0;
    window.scrollTo(0, 0);
    tab.focus({ preventScroll: true });
  };
  if (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !art ||
    !r.width ||
    !r.height ||
    r.bottom <= 0 ||
    r.right <= 0 ||
    r.top >= innerHeight ||
    r.left >= innerWidth
  ) {
    go();
    return;
  }
  openingMe = true;
  const shell = document.createElement('div');
  shell.className = 'v99-contact-transition';
  shell.setAttribute('aria-hidden', 'true');
  const shade = document.createElement('div');
  shade.className = 'v99-contact-shade';
  const copy = document.createElement('div');
  copy.className = 'v99-contact-copy';
  const image = document.createElement('img');
  image.src = art.src;
  image.alt = '';
  const white = document.createElement('div');
  white.className = 'v99-contact-white';
  copy.append(image, white);
  shell.append(shade, copy);
  document.body.append(shell);
  const place = (node, box) =>
    Object.assign(node.style, { left: box.left + 'px', top: box.top + 'px', width: box.width + 'px', height: box.height + 'px' });
  place(copy, r);
  const animate = (node, frames, duration, easing = 'ease-in-out') =>
    node.animate(frames, { duration, easing, fill: 'forwards' }).finished.catch(() => {});
  const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const reveal = [];
  try {
    await animate(shade, [{ opacity: 0 }, { opacity: 1 }], 200);
    await animate(white, [{ opacity: 0 }, { opacity: 1 }], 170);
    await animate(copy, [{ opacity: 1 }, { opacity: 0 }], 160);
    copy.remove();
    go();
    await nextFrame();
    await hero
      .querySelector('.meHeroFront img')
      .decode()
      .catch(() => {});
    const target = hero.getBoundingClientRect();
    const arrival = document.createElement('div');
    arrival.className = 'v99-contact-arrival-white';
    place(arrival, target);
    shell.append(arrival);
    const rest = Array.from(dashboard.children).filter((el) => el !== hero);
    rest.forEach((el) => {
      reveal.push([el, el.style.opacity]);
      el.style.opacity = '0';
    });
    await animate(arrival, [{ opacity: 0 }, { opacity: 1 }], 150);
    await animate(shade, [{ opacity: 1 }, { opacity: 0 }], 160);
    await animate(arrival, [{ opacity: 1 }, { opacity: 0 }], 300);
    await Promise.all(
      reveal.map(([el], i) => {
        const a = el.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 320,
          delay: Math.min(i, 6) * 45,
          fill: 'forwards',
          easing: 'ease-in-out',
        });
        return a.finished
          .catch(() => {})
          .then(() => {
            el.style.opacity = '';
            a.cancel();
          });
      }),
    );
  } finally {
    reveal.forEach(([el, prior]) => (el.style.opacity = prior));
    shell.remove();
    openingMe = false;
  }
}
(() => {
  const dest = document.querySelector('#aboutDestination'),
    root = document.querySelector('#meDashboard');
  new MutationObserver(() => {
    if (dest.hidden) root.classList.remove('v100-contact-stable');
  }).observe(dest, { attributes: true, attributeFilter: ['hidden'] });
})();
function stampIsBlue() {
  return document.querySelector('#intro #enter')?.getAttribute('aria-pressed') === 'true';
}
function stampArt() {
  return document.querySelector(stampIsBlue() ? '#intro .stampReverse img' : '#intro .strips.on') || document.querySelector('#intro img');
}
let dotTimer = 0;
function tintDot() {
  clearTimeout(dotTimer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.body.classList.add('v104-reverse-entry');
}
function releaseDot() {
  clearTimeout(dotTimer);
  dotTimer = setTimeout(() => document.body.classList.remove('v104-reverse-entry'), 220);
}

/* ---------- The front of the stamp: my name in thirteen materials ----------
   Every picture has the name in exactly the same place, so narrow windows onto them still read as one word.
   One window is always open. It drifts by itself from the second strip to the second last and back;
   a mouse or a finger takes over, and when it leaves the drift goes on from there.
   assets/strips-front.webp is the first frame, shown until the pictures are ready. */
(() => {
  const STRIPS = [
    'assets/strip-01.webp',
    'assets/strip-00.webp',
    'assets/strip-08.webp',
    'assets/strip-03.webp',
    'assets/strip-06.webp',
    'assets/strip-09.webp',
    'assets/strip-07.webp',
    'assets/strip-02.webp',
    'assets/strip-04.webp',
    'assets/strip-11.webp',
    'assets/strip-05.webp',
    'assets/strip-10.webp',
    'assets/strip-12.webp',
  ].map((src) => ({ src }));
  const N = STRIPS.length,
    art = $('#enter'),
    intro = $('#intro'),
    face = intro.querySelector('.stampFace:not(.stampReverse)');
  const canvas = document.createElement('canvas'),
    g = canvas.getContext('2d'),
    W = 750,
    H = 1050;
  canvas.className = 'strips';
  canvas.width = W;
  canvas.height = H;
  canvas.setAttribute('aria-hidden', 'true');
  face.classList.add('front');
  face.append(canvas);

  /* the holes along the edges */
  const holes = new Path2D(),
    r = 11.9,
    step = W / 20;
  for (let i = 0; i <= 20; i++)
    for (const y of [0, H]) {
      holes.moveTo(i * step + r, y);
      holes.arc(i * step, y, r, 0, 7);
    }
  for (let i = 0; i <= 28; i++)
    for (const x of [0, W]) {
      holes.moveTo(x + r, i * step);
      holes.arc(x, i * step, r, 0, 7);
    }

  /* what makes it an object: paper thickness behind the picture. The box and the words are printed flat on it */
  const turn = intro.querySelector('.stampTurn');
  for (let k = 0; k < 4; k++) {
    const e = document.createElement('i');
    e.className = 'paper';
    e.style.setProperty('--z', (k - 1.5) * 1.6 + 'px');
    turn.prepend(e);
  }
  const box = '<svg viewBox="0 0 750 1050" aria-hidden="true">',
    plate = (cls, inside) => face.insertAdjacentHTML('beforeend', box.replace('<svg', `<svg class="plate ${cls}"`) + inside + '</svg>');
  plate('pill', '<rect x="100" y="916" width="550" height="76" rx="38"/>');
  plate('name', '<text x="375" y="966" text-anchor="middle">Ish Singh, product designer</text>');
  const relief = new Image();
  relief.src = 'assets/strips-relief.webp';

  let at = 1.5 / N;
  let light = 0.5; // where the light falls: 0 left, 1 right
  function draw() {
    const w = STRIPS.map((_, i) => 1 + 9 * Math.exp(-((i + 0.5 - at * N) ** 2) / 0.9)),
      total = w.reduce((a, b) => a + b);
    let q = 0;
    g.globalCompositeOperation = 'source-over';
    STRIPS.forEach((s, i) => {
      const a = Math.round(q);
      q += (w[i] / total) * W;
      const b = Math.round(q),
        n = b - a;
      if (n < 1) return;
      g.drawImage(s.pic, a, 0, n, H, a, 0, n, H);
      /* each strip is a raised slat: a lit edge on the left, a dark one on the right that falls on the next */
      const e = Math.min(16, n * 0.45),
        l = g.createLinearGradient(a, 0, a + e, 0),
        d = g.createLinearGradient(b - e, 0, b, 0);
      l.addColorStop(0, '#ffffff8c');
      l.addColorStop(0.22, '#ffffff33');
      l.addColorStop(1, '#fff0');
      g.fillStyle = l;
      g.fillRect(a, 0, e, H);
      d.addColorStop(0, '#0000');
      d.addColorStop(1, '#00000080');
      g.fillStyle = d;
      g.fillRect(b - e, 0, e, H);
    });
    g.drawImage(relief, 0, 0, W, H);
    /* one gloss over everything: a wide soft band and a thin bright one, sliding against the movement */
    const x = W * (1.2 - 1.4 * light);
    const lay = (how, stops) => {
      const l = g.createLinearGradient(x - 420, 0, x + 420, 300);
      stops.forEach(([p, a]) => l.addColorStop(p, `rgba(255,255,255,${a})`));
      g.globalCompositeOperation = how;
      g.fillStyle = l;
      g.fillRect(0, 0, W, H);
    };
    lay('overlay', [
      [0, 0],
      [0.32, 0.16],
      [0.5, 0.46],
      [0.68, 0.16],
      [1, 0],
    ]);
    lay('screen', [
      [0, 0],
      [0.4, 0],
      [0.47, 0.3],
      [0.52, 0.34],
      [0.525, 0.05],
      [0.55, 0.04],
      [0.553, 0.3],
      [0.575, 0.26],
      [0.58, 0],
      [1, 0],
    ]);
    g.globalCompositeOperation = 'source-over';
    const dim = g.createLinearGradient(0, 0, W, 0);
    dim.addColorStop(0, `rgba(0,0,0,${0.34 * light})`);
    dim.addColorStop(0.5, 'rgba(0,0,0,0)');
    dim.addColorStop(1, `rgba(0,0,0,${0.34 * (1 - light)})`);
    g.fillStyle = dim;
    g.fillRect(0, 0, W, H);
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = '#000';
    g.fill(holes);
    /* light catches the cut edge */
    g.globalCompositeOperation = 'source-atop';
    g.lineWidth = 4;
    g.strokeStyle = '#00000059';
    g.save();
    g.translate(-1.5, -2);
    g.stroke(holes);
    g.restore();
    g.strokeStyle = '#ffffffb3';
    g.lineWidth = 2.5;
    g.save();
    g.translate(1, 1.5);
    g.stroke(holes);
    g.restore();
  }

  /* the drift: a slow walk that lingers a little on every strip */
  let sway = 0,
    walk = 1,
    way = 1,
    hand = null,
    free = 0,
    last = 0,
    frame = 0,
    ready = false;
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  function tick(t) {
    const dt = Math.min(50, t - (last || t));
    last = t;
    if (hand === null && t > free && !still.matches) {
      walk += (way * dt) / 1250;
      if (walk >= N - 2) {
        walk = N - 2;
        way = -1;
      } else if (walk <= 1) {
        walk = 1;
        way = 1;
      }
    }
    const aim = hand !== null ? hand : (walk - (Math.sin(walk * Math.PI * 2) / (Math.PI * 2)) * 0.85 + 0.5) / N;
    const before = at;
    at += (aim - at) * (1 - Math.exp(-dt / (hand !== null ? 75 : 260)));
    light += ((still.matches ? 0.5 : at) - light) * (1 - Math.exp(-dt / 220));
    if (Math.abs(at - before) > 0.00004 || Math.abs(at - light) > 0.0004) draw();
    /* without a hand on it, the stamp sways along with the drift, so the depth can be seen */
    const goal = hand === null && !still.matches ? 1 : 0;
    sway += (goal - sway) * (1 - Math.exp(-dt / 500));
    turn.parentNode.style.setProperty('--dy', ((at - 0.5) * 26 * sway).toFixed(2) + 'deg');
    turn.parentNode.style.setProperty('--dx', (Math.sin(t / 2600) * 4.5 * sway).toFixed(2) + 'deg');
    frame = requestAnimationFrame(tick);
  }
  const seen = () => ready && !intro.hidden && !document.hidden && !stampIsBlue();
  const wake = () => {
    if (seen()) {
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    } else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
  new MutationObserver(wake).observe(intro, { attributes: true, attributeFilter: ['hidden'] });
  new MutationObserver(wake).observe(art, { attributes: true, attributeFilter: ['aria-pressed'] });
  document.addEventListener('visibilitychange', wake);

  const take = (e) => {
    const b = art.getBoundingClientRect(),
      wide = (b.height * W) / H;
    hand = Math.max(0, Math.min(1, (e.clientX - b.left - (b.width - wide) / 2) / wide));
  };
  const release = () => {
    if (hand === null) return;
    walk = Math.max(1, Math.min(N - 2, hand * N - 0.5));
    hand = null;
    free = performance.now() + 700;
  };
  art.addEventListener('pointerdown', take);
  art.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'mouse' || e.buttons) take(e);
    },
    { passive: true },
  );
  art.addEventListener('pointerleave', release);
  for (const name of ['pointerup', 'pointercancel'])
    art.addEventListener(name, (e) => {
      if (e.pointerType !== 'mouse') release();
    });
  art.addEventListener('keydown', (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d && !stampIsBlue()) {
      walk = Math.max(1, Math.min(N - 2, Math.round(walk) + d));
      free = performance.now() + 4000;
    }
  });

  Promise.all([
    relief.decode(),
    ...STRIPS.map((s) => {
      const i = new Image();
      i.fetchPriority = 'low';
      i.src = s.src;
      return i.decode().then(() => {
        s.pic = document.createElement('canvas');
        s.pic.width = W;
        s.pic.height = H;
        s.pic.getContext('2d').drawImage(i, 0, 0, W, H);
      });
    }),
  ])
    .then(() => {
      ready = true;
      draw();
      canvas.classList.add('on');
      wake();
    })
    .catch(() => {}); // the first frame stays if a picture is missing
})();

/* ---------- The ticket under the stamp ----------
   Two parts on one dotted line: Portfolio and CV. It is a twin of the stamp: the same size, the same place and the same
   movement, copied from it in every frame, so both lean, sway and turn as one sheet.
   Portfolio tears off, everything else fades, and the cards come in. The CV opens in a new tab. */
(() => {
  const intro = $('#intro'),
    art = $('#enter'),
    tilt = intro.querySelector('.stampTilt'),
    turn = intro.querySelector('.stampTurn');
  /* the one-file preview carries the CV inside itself, and a browser won't open a data: address in a new tab */
  const cvUrl = portfolioCV.startsWith('data:')
    ? URL.createObjectURL(new Blob([Uint8Array.from(atob(portfolioCV.split(',')[1]), (c) => c.charCodeAt(0))], { type: 'application/pdf' }))
    : portfolioCV;
  const box = document.createElement('div');
  box.className = 'ticket';
  /* the same two parts on both sides, so whichever side faces you reads the right way round */
  const side = (cls, hide) => `<div class="tkSide ${cls}" ${hide}>
<a class="tk go" href="#works" draggable="false" aria-label="Portfolio, see my work"><i class="sheet"></i><span>Portfolio</span></a>
<a class="tk cv8" href="${cvUrl}" target="_blank" rel="noopener" draggable="false" aria-label="CV, opens a PDF in a new tab"><i class="sheet"></i><span>CV</span></a></div>`;
  box.innerHTML = `<div class="tkTilt"><div class="tkTurn">${side('', '')}${side('tkBack', 'inert')}</div></div>`;
  intro.append(box);
  document.querySelectorAll('a[href^="data:application/pdf"]').forEach((l) => {
    l.href = cvUrl;
  });
  const [myTilt, myTurn] = box.querySelectorAll('.tkTilt,.tkTurn'),
    sides = box.querySelectorAll('.tkSide'),
    go = [...box.querySelectorAll('.go')],
    cv = [...box.querySelectorAll('.cv8')];
  const torn = (parts, on) => parts.forEach((t) => t.classList.toggle('tear', on));

  const copy = () => {
    myTilt.style.cssText = tilt.style.cssText;
  };
  new MutationObserver(copy).observe(tilt, { attributes: true, attributeFilter: ['style'] });
  copy();
  new MutationObserver(() => {
    myTurn.style.cssText = turn.style.cssText;
  }).observe(turn, { attributes: true, attributeFilter: ['style'] });
  new MutationObserver(() => sides.forEach((s, i) => (s.inert = stampIsBlue() === !i))).observe(art, {
    attributes: true,
    attributeFilter: ['aria-pressed'],
  });
  for (const t of [...go, ...cv]) {
    let y = 0;
    t.addEventListener(
      'pointermove',
      (e) => {
        if (e.pointerType === 'mouse') window.stampLean.aim(e);
      },
      { passive: true },
    );
    t.addEventListener('pointerleave', () => window.stampLean.rest());
    t.addEventListener('pointerdown', (e) => {
      y = e.clientY;
    });
    t.addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'mouse' && e.clientY - y > 34) t.click();
    }); // a pull downwards tears it too
  }

  const whole = () => {
    torn([...go, ...cv], false);
    box.classList.remove('gone');
    art.style.visibility = '';
  };
  const pause = (ms) => new Promise((r) => setTimeout(r, ms));
  const inside = enter;
  let leaving = false;
  enter = async (destination = 'works') => {
    if (leaving || entered || opening) return;
    leaving = true;
    if (!reduced && !intro.hidden) {
      torn(go, true);
      await pause(430);
      const out = [art, ...cv].map((n) =>
        n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, easing: 'ease-in', fill: 'forwards' }),
      );
      await pause(330);
      art.style.visibility = 'hidden';
      box.classList.add('gone');
      out.forEach((a) => a.cancel());
    }
    try {
      await inside(destination, true);
    } finally {
      leaving = false;
    }
  };
  const openWork = (e) => {
    e.preventDefault();
    e.stopPropagation();
    enter('works');
  };
  const openCv = (e) => {
    e.stopPropagation();
    if (reduced || cv[0].classList.contains('tear')) return;
    torn(cv, true);
    setTimeout(() => {
      if (leaving) return;
      torn(cv, false);
      const back = [
        { opacity: 0, translate: '0 -8px' },
        { opacity: 1, translate: '0 0' },
      ];
      cv.forEach((c) => c.animate(back, { duration: 320, easing: 'ease-out' }));
    }, 1700);
  };
  go.forEach((g) => (g.onclick = openWork));
  cv.forEach((c) => (c.onclick = openCv));
  new MutationObserver(() => {
    if (intro.hidden) return;
    whole();
    if (!reduced)
      box.animate(
        [
          { opacity: 0, transform: 'scale(.88)' },
          { opacity: 1, transform: 'scale(1)' },
        ],
        { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' },
      );
  }).observe(intro, { attributes: true, attributeFilter: ['hidden'] });
})();

/* ---------- Email and phone ----------
   Neither is written out on the page or in the code. They appear only when someone asks. */
const spell = (s) => [...atob(s)].reverse().join('');
const contactInfo = { email: () => spell('bW9jLmxpYW1nQGhnbmlzbmFoc2luaHNp'), phone: () => spell('NDEzNjUgNzYyODggMTkr') };
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {}
  const t = document.createElement('textarea');
  t.value = text;
  t.style.cssText = 'position:fixed;opacity:0';
  document.body.append(t);
  t.select();
  const ok = document.execCommand('copy');
  t.remove();
  return ok;
}
let noteTimer;
function note(title, text, action = '') {
  document.querySelector('.note')?.remove();
  clearTimeout(noteTimer);
  const n = document.createElement('div');
  n.className = 'note';
  n.setAttribute('role', 'status');
  n.innerHTML = `<div><b>${title}</b><span>${text}</span></div>${action}<button type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`;
  const close = () => {
    n.classList.add('bye');
    setTimeout(() => n.remove(), 250);
  };
  n.lastChild.onclick = close;
  document.body.append(n);
  noteTimer = setTimeout(close, 7000);
}
async function callMe() {
  const phone = contactInfo.phone(),
    ok = await copyText(phone);
  note(
    ok ? 'Number copied' : 'Here’s my number',
    phone,
    matchMedia('(pointer:coarse)').matches ? `<a href="tel:${phone.replaceAll(' ', '')}">Call</a>` : '',
  );
}
async function emailMe() {
  const email = contactInfo.email(),
    ok = await copyText(email);
  note('Opening your email', ok ? 'If nothing opens, my address is already copied.' : email);
  location.href = 'mailto:' + email;
}
document.addEventListener('click', (e) => {
  if (e.target.closest?.('[data-email]')) {
    e.preventDefault();
    emailMe();
  }
});

/* ---------- Me ----------
   The page itself is in index.html. This file adds the line of stops and makes the cards work. */
{
  const dest = $('#aboutDestination'),
    root = $('#meDashboard'),
    header = $('#home header');
  $('#home').classList.toggle('separate', mode === 'separate');
  $('#compactMode').setAttribute('aria-pressed', String(mode === 'compact'));
  $('#separateMode').setAttribute('aria-pressed', String(mode === 'separate'));

  /* arriving: the tiles come in once, unless the contact card flew here */
  const activate = () => {
    if (dest.hidden) return;
    root.classList.remove('meAnimate');
    if (root.classList.contains('v100-contact-stable')) return;
    void root.offsetWidth;
    root.classList.add('meAnimate');
  };
  new MutationObserver(activate).observe(dest, { attributes: true, attributeFilter: ['hidden'] });
  const shade = () => {
    if (!dest.hidden) header.classList.toggle('scrolled', dest.scrollTop > 35);
  };
  dest.addEventListener('scroll', shade, { passive: true });
  $('#aboutTab').addEventListener('click', () => requestAnimationFrame(shade));

  root.querySelector('.cv').onclick = () => {
    const a = document.createElement('a');
    a.href = document.querySelector('.ticket .cv8').href;
    a.target = '_blank';
    a.rel = 'noopener';
    a.click();
  };
  root.querySelector('.ring').onclick = callMe;

  /* the star: five cursors make it, each holding one point. Under the mouse, or under a thumb, it spins away and a sentence spins in (open.css, .made.spun).
     Everything is drawn in a 400 by 320 space. */
  const made = root.querySelector('.made'),
    svg = made.querySelector('svg');
  const still = matchMedia('(prefers-reduced-motion: reduce)'),
    R = 108,
    X = 200,
    Y = 146,
    DIR = [
      [0, -1],
      [1, 0],
      [0, 1],
      [-1, 0],
    ];
  const crew = [
    ['Figma', '#a78bff', 0],
    ['Codex', '#d8f542', 1],
    ['Higgsfield', '#ff7ac6', 2],
    ['Claude', '#ff8f6b', 3],
    ['React', '#6fe3ff', 4],
  ]; // name, colour, the point it holds
  svg.innerHTML =
    '<g class="grid"></g><path class="body" fill="#5fe0b5"/><g class="box"><rect fill="none" stroke="#8a84ff" stroke-width="2"/>' +
    '<rect class="h" width="9" height="9" fill="#000" stroke="#8a84ff" stroke-width="2"/>'.repeat(4) +
    '</g><g class="crew">' +
    crew
      .map(([n, c, k]) => {
        const w = n.length * 8.6 + 17,
          left = k === 3;
        return `<g class="who"><path d="M0 0l5 20l5.500-7.500l9-2.500z" fill="${c}" stroke="#000"${left ? ' transform="scale(-1 1)"' : ''}/><g transform="translate(${left ? -13 - w : 13} 17)"><rect width="${w}" height="27" rx="6" fill="${c}"/><text x="${w / 2}" y="19" text-anchor="middle">${n}</text></g></g>`;
      })
      .join('') +
    '</g>';
  svg.querySelector('.grid').innerHTML = Array.from(
    { length: 88 },
    (_, i) => `<circle cx="${25 + (i % 11) * 35}" cy="${6 + ((i / 11) | 0) * 40}" r="1.2" fill="#3a3a40"/>`,
  ).join('');
  const body = svg.querySelector('.body'),
    [frame, ...corners] = svg.querySelectorAll('.box rect'),
    who = [...svg.querySelectorAll('.who')];
  const ease = (v) => ((v = Math.max(0, Math.min(1, v))), v * v * (3 - 2 * v)),
    mix = (a, b, v) => a + (b - a) * v;
  let born = 0,
    seen = false,
    raf = 0;

  const outline = (now) => {
    // the star at this moment: four tips, and how deep it is cut in between
    const s = still.matches ? 99 : (now - born) / 1000,
      turn = Math.floor((s - 5) / 1.7),
      beat = ((s - 5) / 1.7) % 1;
    const pull = (k) => (s > 5 && turn % 5 === k ? Math.sin(beat * Math.PI) : 0);
    const tip = DIR.map(([x, y], k) => {
      const l = R * (mix(0.34, 1, ease((s - 0.5 - k * 0.75) / 0.8)) - 0.13 * pull(k));
      return [x * l, y * l];
    });
    const cut = ease((s - 3.6) / 0.9) - 0.3 * pull(4),
      a = mix(1, 0.33, cut),
      b = mix(0.55, 0.117, cut);
    let d = `M${X + tip[0][0]} ${Y + tip[0][1]}`,
      mid;
    for (let k = 0; k < 4; k++) {
      const P = tip[k],
        Q = tip[(k + 1) % 4],
        c1 = [P[0] * a + Q[0] * b, P[1] * a + Q[1] * b],
        c2 = [Q[0] * a + P[0] * b, Q[1] * a + P[1] * b];
      d += `C${X + c1[0]} ${Y + c1[1]} ${X + c2[0]} ${Y + c2[1]} ${X + Q[0]} ${Y + Q[1]}`;
      if (k === 1) mid = [0, 1].map((i) => (P[i] + 3 * c1[i] + 3 * c2[i] + Q[i]) / 8);
    }
    return { d, tip, hold: [...tip, mid], s };
  };
  const draw = (now) => {
    const o = outline(now),
      [T, Rt, B, L] = o.tip,
      x = X + L[0],
      y = Y + T[1],
      w = Rt[0] - L[0],
      h = B[1] - T[1];
    body.setAttribute('d', o.d);
    frame.setAttribute('x', x);
    frame.setAttribute('y', y);
    frame.setAttribute('width', w);
    frame.setAttribute('height', h);
    corners.forEach((c, i) => {
      c.setAttribute('x', x + (i % 2) * w - 4.5);
      c.setAttribute('y', y + (i > 1) * h - 4.5);
    });
    who.forEach((g, i) => {
      const [hx, hy] = o.hold[i],
        inn = ease((o.s - i * 0.75) / 0.5);
      g.setAttribute('transform', `translate(${X + hx + (1 - inn) * (i === 3 ? -70 : 70)} ${Y + hy + (1 - inn) * 40})`);
      g.style.opacity = inn;
    });
  };
  const tick = (now) => {
    raf = 0;
    draw(now);
    if (seen && !still.matches) raf = requestAnimationFrame(tick);
  };
  const tell = (v) => {
    made.classList.toggle('spun', v);
    made.setAttribute('aria-pressed', String(v));
  };
  new IntersectionObserver(
    ([e]) => {
      seen = e.isIntersecting;
      if (!seen) return tell(false);
      if (!born) born = performance.now();
      if (!raf) raf = requestAnimationFrame(tick);
    },
    { threshold: 0.35 },
  ).observe(made);
  made.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') tell(true);
  });
  made.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') tell(false);
  });
  /* a thumb: it turns while you hold it, and goes back when you let go. A quick tap still shows the words long enough to read */
  let held = 0,
    wait;
  made.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    clearTimeout(wait);
    held = performance.now();
    tell(true);
  });
  const letGo = (e) => {
    if (e.pointerType === 'mouse' || !held) return;
    wait = setTimeout(() => tell(false), e.type === 'pointercancel' ? 0 : Math.max(0, 2200 - (performance.now() - held)));
    held = 0;
  };
  made.addEventListener('pointerup', letGo);
  made.addEventListener('pointercancel', letGo);
  made.addEventListener('contextmenu', (e) => e.preventDefault());
  made.addEventListener('click', (e) => {
    if (!e.detail) tell(!made.classList.contains('spun')); // the keyboard
  });
  new IntersectionObserver(([e]) => root.querySelector('.lap').classList.toggle('on', e.isIntersecting)).observe(
    root.querySelector('.lap'),
  );
}

/* ---------- Me: the card that flips and tilts ---------- */
(() => {
  const hero = document.querySelector('#meDashboard .meHero');
  if (!hero) return;
  const mail = hero.querySelector('.meHeroMail'),
    reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let flipped = false;
  function setFlip(v) {
    flipped = v;
    hero.classList.toggle('is-flipped', v);
    hero.setAttribute('aria-expanded', String(v));
    hero.setAttribute('aria-label', v ? 'Flip introduction card to front' : 'Flip introduction card for contact');
    mail.tabIndex = v ? 0 : -1;
    mail.style.pointerEvents = v ? 'auto' : 'none';
  }
  setFlip(false);
  hero.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    setFlip(!flipped);
  });
  hero.addEventListener('keydown', (e) => {
    if (e.target !== hero) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setFlip(!flipped);
    }
  });
  hero.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || reduce.matches) return;
      const r = hero.getBoundingClientRect(),
        x = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)),
        y = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
      hero.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
      hero.style.setProperty('--ry', `${(x - 0.5) * 14}deg`);
      hero.style.setProperty('--mx', `${x * 100}%`);
      hero.style.setProperty('--my', `${y * 100}%`);
      hero.style.setProperty('--lift', '-3px');
      hero.style.setProperty('--glow', '.65');
    },
    { passive: true },
  );
  function reset() {
    for (const [k, v] of Object.entries({ '--rx': '0deg', '--ry': '0deg', '--lift': '0px', '--glow': '0' })) hero.style.setProperty(k, v);
  }
  hero.addEventListener('pointerleave', reset);
  hero.addEventListener('pointercancel', reset);
  const dest = document.querySelector('#aboutDestination');
  new MutationObserver(() => {
    if (dest.hidden) {
      setFlip(false);
      reset();
    }
  }).observe(dest, { attributes: true, attributeFilter: ['hidden'] });
})();

/* ---------- Me: one line, six stops. One is open at a time, and a second click closes it ---------- */
{
  const BEHANCE = 'https://www.behance.net/ishnishansingh';
  // a picture with its name below: opens one of my projects here, or my Behance
  const pic = (name, file, id) => {
    const inside = `<img src="${file}" alt="" loading="lazy"><small>${name}</small>`;
    return id
      ? `<button type="button" class="pic" data-id="${id}" aria-label="${name}, open the project">${inside}</button>`
      : `<a class="pic" href="${BEHANCE}" target="_blank" rel="noopener" aria-label="${name} on Behance">${inside}</a>`;
  };
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const STOPS = [
    [
      'Architecture',
      '2014–19',
      'Jamia',
      'My first step into designing: a ship, a housing tower and a new Chandni Chowk.',
      '#ecb64e',
      pic('INS Viraat', 'assets/me-viraat.webp') +
        pic('Helix Housing', 'assets/me-helix.webp') +
        pic('Chandni Chowk', 'assets/me-chandni.webp'),
      'three',
    ],
    [
      'Product design',
      '2019–21',
      'IIT Delhi',
      'Spent two years perfecting my UI/UX game.',
      '#ff8f6b',
      pic('SIO', 'assets/me-sio.webp', 'sio') + pic('Coffee mug', 'assets/me-mug.webp') + pic('Icarus Lamp', 'assets/me-lamp.webp'),
      'three',
    ],
    [
      'Siemens',
      '2020–21',
      'UX Research Intern',
      'Did a lot of research around mixed reality and UX.',
      '#3fb89d',
      pic('Mixed reality', 'assets/me-reality.webp', 'mr') +
        pic('Mobility map', 'assets/me-map.webp', 'mr') +
        pic('City in layers', 'assets/me-layers.webp', 'mr'),
      'three',
    ],
    [
      'TCS',
      '2021–23',
      'UI/UX Designer',
      'Dashboards, risk management and B2B SaaS, for 500K employees.',
      '#8a84ff',
      pic('Crisis app', 'assets/me-crisis.webp', 'crisis') + pic('Components', 'assets/me-library.webp', 'crisis'),
    ],
    [
      'frog',
      '2024–26',
      'Interaction Designer II',
      'Helping a million people a month find a car.',
      '#e066b4',
      pic('NEXA', 'assets/me-nexa.webp', 'nexa') + pic('ARENA', 'assets/me-arena.webp', 'arena'),
    ],
    [
      'Now',
      '2026',
      'Say hi',
      'Hi! I can build products for you too.',
      '#d8f542',
      `<button type="button" class="hi" data-email>${icon('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7.5l8 6 8-6"/>')}<b>Email me</b></button><button type="button" class="hi call">${icon('<path d="M6.5 3.5h3l1.6 4.2-2 1.5a12 12 0 0 0 5.7 5.7l1.5-2 4.2 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>')}<b>Call me</b></button>`,
    ],
  ];
  const SIZE = [1.06, 1.32, 0.92, 0.92, 0.95, 0.62]; // widths of the closed stops on a computer
  const box = document.createElement('section');
  box.className = 'stops';
  box.setAttribute('aria-label', 'Education and work');
  box.innerHTML =
    '<ol>' +
    STOPS.map(
      ([name, years, where, text, colour, more, cls = ''], i) =>
        `<li style="--c:${colour}"><button type="button" class="stop" aria-controls="stop${i}"><i></i><b>${name}</b><span>${where}</span><em>${years}</em></button><div class="told" id="stop${i}"><div><div class="say ${cls}"><p>${text}</p><div class="cards">${more}</div></div></div></div></li>`,
    ).join('') +
    '</ol>';
  const items = [...box.querySelectorAll('li')];
  const openStop = (n) => {
    items.forEach((li, i) => {
      li.classList.toggle('open', i === n);
      li.firstChild.setAttribute('aria-expanded', String(i === n));
      li.lastChild.inert = i !== n;
    });
    box.classList.toggle('shut', n < 0);
    box.firstChild.style.gridTemplateColumns = items.map((_, i) => SIZE[i] + (i === n ? 0.55 : 0) + 'fr').join(' ');
  };
  items.forEach((li, i) => (li.firstChild.onclick = () => openStop(li.classList.contains('open') ? -1 : i)));
  box.querySelectorAll('[data-id]').forEach((b) => (b.onclick = () => visit(b.dataset.id)));
  box.querySelector('.call').onclick = callMe;
  openStop(4); // frog
  $('#meDashboard .loud').before(box);
}

/* ---------- Opening a project ----------
   Each project is its own page (work/<id>.html), shown in a frame over the cards.
   Opening: the other cards leave, the chosen card flies to its place on the page, then the
   screens and words arrive around it. Back from the overview plays the same thing in reverse.
   Back from any later page is quieter: the page dissolves and the card slides into its place.
   The cards underneath are never rebuilt, so Back returns to exactly the same spot. */
const pages = ['nexa', 'arena', 'crisis', 'telecom', 'aspatal', 'money', 'bajaj', 'sio', 'car', 'mr', 'audio', 'bharat'];
const project = $('#project');
const single = !!window.PREVIEW; // the one-file preview has no addresses of its own
const inHash = () => projects.find((p) => pages.includes(p.id) && location.hash === '#project/' + p.id)?.id;
const cardOf = (id) => document.querySelector(`.card[data-id="${id}"]`);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let current = null,
  sheet = null,
  turn = 0;

function visit(id, card) {
  if (detailOpen || !pages.includes(id)) return;
  if (!single) history.pushState({ gallery: true }, '', '#project/' + id);
  showProject(id, card);
}

/* ---------- the page itself ---------- */
function putPage(id) {
  const f = document.createElement('iframe');
  f.title = projects.find((p) => p.id === id).name + ' case study';
  f.allow = 'clipboard-write; fullscreen; autoplay';
  f.ready = new Promise((done) => {
    f.done = done;
    setTimeout(done, 6000);
  }); // answers with the card's place on the page
  if (single) f.srcdoc = window.PREVIEW.page(id);
  else f.src = 'work/' + id + '.html';
  project.append(f);
  sheet = f;
  current = id;
  return f;
}
const say = (f, msg) => f?.contentWindow?.postMessage({ portfolio: 1, ...msg }, '*');

/* ---------- the travelling card ---------- */
const place = (el) => {
  // where a card sits, without its hover tilt
  const t = el.style.transform;
  el.style.transform = 'none';
  const r = el.getBoundingClientRect();
  el.style.transform = t;
  return { x: r.left, y: r.top, w: r.width, h: r.height, r: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 14 };
};
const inView = (b) =>
  dock.dataset.destination === 'works' && b.w && b.x + b.w > 0 && b.x < innerWidth && b.y + b.h > 0 && b.y < innerHeight;
function flyer(id) {
  const d = document.createElement('div');
  d.className = 'flyer';
  d.innerHTML = '<img alt="">';
  d.firstChild.src = cardOf(id).querySelector('img').src;
  document.body.append(d);
  return d;
}
const pose = (b, k) => ({
  transform: `translate(${b.x}px,${b.y}px) scale(${b.w / k.w},${b.h / k.h})`,
  borderRadius: (b.r * k.w) / b.w + 'px',
});
function fly(d, from, to, ms) {
  const k = from.w > to.w ? from : to;
  d.style.width = k.w + 'px';
  d.style.height = k.h + 'px';
  Object.assign(d.style, pose(to, k));
  return d
    .animate([pose(from, k), pose(to, k)], { duration: ms, easing: 'cubic-bezier(.55,0,.1,1)', fill: 'backwards' })
    .finished.catch(() => {});
}
/* everything around the card: header, dock and the other cards */
const around = (id) =>
  [...cards.filter((c) => c.dataset.id !== id && inView(place(c))), $('#home header'), dock, $('.worksHeading'), rail].filter(Boolean);
const gone = (el, i, back) => {
  const s = desktop() ? '0 26px' : '0 34px',
    a = [
      { opacity: 1, translate: '0 0' },
      { opacity: 0, translate: s },
    ];
  return el.animate(back ? a.reverse() : a, {
    duration: back ? 380 : 240,
    delay: Math.min(i, 6) * (back ? 34 : 16),
    easing: back ? 'cubic-bezier(.2,.8,.2,1)' : 'ease-in',
    fill: 'both',
  });
};

/* on a computer the other cards come back from the left, the furthest one first, and the project card lands between them */
const deal = (el, i, n) => {
  const b = place(el);
  return el.animate([{ translate: -(b.x + b.w + 90 + i * 40) + 'px 0' }, { translate: '0 0' }], {
    duration: 820,
    delay: (n - 1 - i) * 70,
    easing: 'cubic-bezier(.16,.95,.3,1)',
    fill: 'both',
  });
};

/* ---------- open ---------- */
async function showProject(id, card) {
  const mine = ++turn;
  hideTip();
  setLift(-1);
  detailOpen = true;
  document.querySelectorAll('.flyer').forEach((n) => n.remove());
  document.body.classList.add('project-open');
  const from = card && !reduced && place(card);
  if (!from || !inView(from)) {
    project.hidden = false;
    const f = putPage(id);
    if (!reduced) project.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260 });
    await f.ready;
    if (mine === turn) {
      f.classList.add('on');
      f.focus({ preventScroll: true });
      say(f, { play: 1 });
    }
    return;
  }
  const d = flyer(id),
    rest = around(id).map((el, i) => gone(el, i));
  fly(d, from, from, 1);
  card.style.visibility = 'hidden';
  project.hidden = false;
  const veil = project.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 60, fill: 'both' }),
    f = putPage(id);
  const [to] = await Promise.all([f.ready, wait(240)]);
  card.style.visibility = '';
  if (mine !== turn) {
    d.remove();
    rest.forEach((a) => a.cancel());
    return;
  }
  const land = to || { x: innerWidth * 0.3, y: innerHeight * 0.35, w: innerWidth * 0.4, h: innerWidth * 0.25, r: 16 };
  const flight = fly(d, from, land, 620);
  await veil.finished.catch(() => {});
  f.classList.add('on'); // the empty page is as black as the veil, so it can appear unnoticed
  await flight;
  rest.forEach((a) => a.cancel());
  if (mine !== turn) return d.remove();
  say(f, { play: 1 });
  f.focus({ preventScroll: true });
  await wait(60);
  d.remove();
}

/* ---------- back ---------- */
async function hideProject() {
  if (!detailOpen) return;
  const mine = ++turn,
    id = current,
    f = sheet,
    card = cardOf(id);
  detailOpen = false;
  current = null;
  $('#intro').hidden = true;
  $('#home').hidden = false;
  $('#home main').style.visibility = 'visible';
  const done = () => {
    document.body.classList.remove('project-open');
    if (mine !== turn) return;
    project.hidden = true;
    project.replaceChildren();
    sheet = null;
    schedule();
  };
  if (dock.dataset.destination === 'works' && !inView(place(card))) {
    // came here through "Next": bring that card into view first
    const s = card.parentElement;
    if (desktop()) stack.scrollLeft = s.offsetLeft - stack.firstElementChild.offsetLeft - (innerWidth - s.offsetWidth) / 3;
    else stack.scrollTop = s.offsetTop - stack.firstElementChild.offsetTop - innerHeight * 0.2;
  }
  if (reduced) return done();
  if (f.at > 0) {
    const all = [card, ...around(id)].map((el, i) =>
      el.animate(
        [
          { opacity: 0, translate: desktop() ? '46px 0' : '0 46px' },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 520, delay: 90 + Math.min(i, 6) * 30, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' },
      ),
    );
    const veil = project.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 340, easing: 'ease-out', fill: 'forwards' });
    await veil.finished.catch(() => {});
    done();
    veil.cancel();
    await Promise.all(all.map((a) => a.finished.catch(() => {})));
    if (mine === turn) card.focus({ preventScroll: true, focusVisible: false });
    return;
  }
  const from = await Promise.race([
    new Promise((r) => {
      f.left = r;
      say(f, { leave: 1 });
    }),
    wait(1100),
  ]);
  if (mine !== turn) return;
  const to = place(card);
  if (!from || !inView(to)) {
    await project.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260 }).finished.catch(() => {});
    return done();
  }
  const d = flyer(id),
    rest = around(id);
  card.style.visibility = 'hidden';
  const flight = fly(d, from, to, 560);
  f.classList.remove('on');
  await wait(170);
  if (mine !== turn) {
    d.remove();
    card.style.visibility = '';
    return;
  }
  const others = rest.filter((el) => cards.includes(el));
  const back = rest.map((el, i) => (desktop() && cards.includes(el) ? deal(el, others.indexOf(el), others.length) : gone(el, i, true)));
  project
    .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: 'forwards' })
    .finished.then((a) => {
      done();
      a.cancel();
    })
    .catch(() => {});
  await flight;
  card.style.visibility = '';
  d.remove();
  nudge(card, 0, 0);
  Promise.all(back.map((a) => a.finished.catch(() => {}))).then(() => back.forEach((a) => a.cancel()));
  if (mine === turn) card.focus({ preventScroll: true, focusVisible: false });
}

function leaveProject() {
  if (!single && history.state?.gallery) return history.back();
  if (!single) history.replaceState(null, '', location.pathname + location.search);
  hideProject();
}

/* ---------- messages from the page ---------- */
addEventListener('message', async (e) => {
  const m = e.data,
    f = [...project.children].find((n) => n.contentWindow === e.source);
  if (!m?.portfolio || !f) return;
  if (m.need && single) return say(f, { file: m.need, html: window.PREVIEW.demo(m.need) });
  if (m.ready) return f.done(m.card);
  if ('at' in m) return void (f.at = m.at); // which page of the project is open
  if (f !== sheet) return;
  if (m.left) return f.left?.(m.card);
  if (m.back) return leaveProject();
  if (m.open && pages.includes(m.open)) {
    // next project: the old page fades under the new one
    if (!single) history.replaceState(history.state, '', '#project/' + m.open);
    swapPage(m.open);
  }
});
async function swapPage(id) {
  const old = sheet,
    next = putPage(id);
  await next.ready;
  if (next !== sheet) return next.remove();
  next.classList.add('on');
  next.focus({ preventScroll: true });
  say(next, { play: 1 });
  setTimeout(() => old?.remove(), 450);
}
addEventListener('popstate', () => {
  const id = inHash();
  if (!id) hideProject();
  else if (!detailOpen) showProject(id);
  else if (id !== current) swapPage(id);
});
/* links to a project from the gallery open here too */
document.addEventListener('click', (e) => {
  const id = e.target.closest?.('a[href^="#project/"]')?.getAttribute('href').slice(9);
  if (id) {
    e.preventDefault();
    visit(id);
  }
});
/* arriving on a project link: the cards are made ready underneath */
if (inHash()) {
  entered = true;
  $('#intro').hidden = true;
  $('#home').hidden = false;
  $('#home').style.visibility = $('#home main').style.visibility = 'visible';
  showDestination('works');
  showProject(inHash());
}
