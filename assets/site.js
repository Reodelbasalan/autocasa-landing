/* AUTOCASA landing. Settings first, then one block per section. */
(function () {
'use strict';

/* ---------- SETTINGS ---------- */
var CFG = {
  messenger: 'autocasamain',   // Facebook page username: every button opens this page on Messenger
  pixel: ''                    // Meta Pixel ID
};
var HEAD = '0917 326 6208';

var SERVICES = [
  ['Oil Change Package with PMS', '₱3,998'], ['Brake Pad Replacement', '₱3,500'], ['Rotor Reface', '₱1,500'],
  ['ATF Change Package', '₱8,488'], ['Throttle/EGR Cleaning Package', '₱1,500'], ['Aircon Cleaning', '₱3,488'],
  ['Coolant Flushing', '₱2,000'], ['Regular check-up', ''], ['Not sure, please advise', '']
];

var AREAS = [
  { id: 'metro', name: 'Metro Manila' },
  { id: 'bulacan', name: 'Bulacan' },
  { id: 'north', name: 'North Luzon' },
  { id: 'south', name: 'Visayas' }
];
var NOADDR = 'Call the head office for directions to this branch.';
var BRANCHES = [
  { id: 'congressional', r: 'metro', n: 'Congressional, Quezon City', t: 'Congressional', a: '14 Congressional Ave., Brgy. Ramon Magsaysay, Bago Bantay, Quezon City', l: 'Head office. Near EDSA, in front of S&R.', p: '0917 326 6208' },
  { id: 'munoz', r: 'metro', n: 'Muñoz, Quezon City', t: 'Muñoz', a: '12 Congressional Ave., Brgy. Ramon Magsaysay, Quezon City', l: 'Near EDSA, in front of S&R, beside Baliwag.', p: '0917 327 7800' },
  { id: 'camarin', r: 'metro', n: 'Camarin, Caloocan', t: 'Camarin', a: '977 Capt. FS Samano Road, Brgy. 175, Caloocan City', l: 'Corner Ilang-Ilang, beside UNO Fuel Station, in front of Quick Quack Car Wash.', p: '0917 704 0516' },
  { id: 'maybunga', r: 'metro', n: 'Maybunga, Pasig', t: 'Maybunga', a: '61 F. Legaspi St., Brgy. Maybunga, Pasig City', l: 'Beside PTT Gas Station, in front of Parkwood Phase 4A Village, near Rainforest Park.', p: '0917 714 3077' },
  { id: 'sucat', r: 'metro', n: 'Sucat, Parañaque', t: 'Sucat', a: 'Sucat, Parañaque City', l: NOADDR, p: HEAD },
  { id: 'malolos', r: 'bulacan', n: 'Malolos-Calumpit, Bulacan', t: 'Malolos-Calumpit', a: 'McArthur Highway, Bulacan Agro Industrial Subd., Pio Cruzcosa, Calumpit, Bulacan', l: 'Beside Yosemite Builders Parks, in front of Rephil Gasoline Station.', p: '0917 707 3293' },
  { id: 'meycauayan', r: 'bulacan', n: 'Meycauayan, Bulacan', t: 'Meycauayan', a: '10 McArthur Highway, Brgy. Bancal, Meycauayan, Bulacan', l: 'Beside KUPPS Cafe and Hollywood Suites and Resort.', p: '0917 114 8327' },
  { id: 'stamaria', r: 'bulacan', n: 'Sta. Maria, Bulacan', t: 'Sta. Maria', a: '976 Fatima St., Bagbaguin, Sta. Maria, Bulacan', l: 'In front of JRG Fuel Hub and JJ Roadside Dampa, beside Kaijo Steak and Ramen.', p: HEAD },
  { id: 'bustos', r: 'bulacan', n: 'Bustos, Bulacan', t: 'Bustos', a: 'Bustos, Bulacan', l: NOADDR, p: HEAD },
  { id: 'lomadegato', r: 'bulacan', n: 'Loma de Gato, Marilao', t: 'Loma de Gato', a: 'Blk 216a, Lot 22J, Phase 2, Metrogate 2, Moldex Main Road, Loma de Gato, Marilao, Bulacan', l: 'In front of Moldex Products, Inc.', p: '0918 967 0778' },
  { id: 'balagtas', r: 'bulacan', n: 'Balagtas, Bulacan', t: 'Balagtas', a: 'McArthur Highway, Tiwala St., Borol 1st, Balagtas, Bulacan', l: '', p: '0956 744 0081' },
  { id: 'concepcion', r: 'north', n: 'Concepcion, Tarlac', t: 'Concepcion', a: '230 A. Bonifacio St., Brgy. San Jose, Concepcion, Tarlac', l: 'Near the town proper and the San Jose Barangay Hall.', p: '0917 137 6766' },
  { id: 'capas', r: 'north', n: 'Capas, Tarlac', t: 'Capas', a: 'McArthur Highway, Sitio Garden, Dolores, Capas, Tarlac', l: '', p: '0917 153 8816' },
  { id: 'sanfabian', r: 'north', n: 'San Fabian, Pangasinan', t: 'San Fabian', a: 'Espejo St., San Fabian, Pangasinan', l: 'Beside True Colors Paint Center, in front of TLC Laundry.', p: '0917 137 5504' },
  { id: 'tuguegarao', r: 'north', n: 'Tuguegarao, Cagayan', t: 'Tuguegarao', a: 'Enrile Boulevard, Brgy. Carig, Tuguegarao, Cagayan', l: '', p: '0955 122 0548' },
  { id: 'solana', r: 'north', n: 'Solana, Cagayan', t: 'Solana', a: 'Purok 3, Lingu, Solana, Cagayan', l: '', p: '0975 055 2489' },
  { id: 'borongan', r: 'south', n: 'Borongan, Eastern Samar', t: 'Borongan', a: 'Accion St., Brgy. Sabang South, Borongan City, Eastern Samar', l: 'In front of Wyns Construction Supply.', p: '0916 681 6732' }
];
var LOGOS = [
  ['shellhelix', 171, 64, 'Shell Helix'], ['bosch', 216, 48, 'Bosch'], ['motul', 177, 48, 'Motul'], ['amsoil', 175, 64, 'Amsoil'],
  ['aisin', 251, 48, 'Aisin'], ['ngk', 96, 96, 'NGK'], ['bendix', 105, 64, 'Bendix'], ['wurth', 225, 48, 'Würth'],
  ['vic', 96, 96, 'VIC filters'], ['hardex', 246, 48, 'Hardex'], ['rymax', 178, 48, 'Rymax'], ['splitfire', 169, 48, 'Splitfire'],
  ['fleetmax', 96, 96, 'Fleetmax'], ['hpure', 164, 64, 'H-Pure'], ['hiq', 200, 64, 'Hi-Q'], ['bluechem', 102, 96, 'Bluechem']
];

/* ---------- HELPERS ---------- */
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
var NS = 'http://www.w3.org/2000/svg';
function el(tag, attrs, text) { var n = document.createElement(tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; return n; }
function sv(tag, attrs, text) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); if (text != null) n.textContent = text; return n; }
function replay(node, cls) { node.classList.remove(cls); void node.offsetWidth; node.classList.add(cls); }
function telLink(p) { return 'tel:' + p.replace(/\D/g, '').replace(/^0/, '+63'); }
function seen(nodes, fn, opt) {
  if (!('IntersectionObserver' in window)) { nodes.forEach(function (n) { fn(n, true); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); fn(e.target, true); } }); }, opt || { threshold: .12, rootMargin: '0px 0px -6% 0px' });
  nodes.forEach(function (n) { io.observe(n); });
}
function track(ev, data) { if (window.fbq) window.fbq('track', ev, data || {}); }

/* ---------- AD SOURCE: keeps utm tags so the team knows which ad a request came from ---------- */
var SRC = (function () {
  var q = new URLSearchParams(location.search);
  var v = ['utm_source', 'utm_campaign', 'utm_content'].map(function (k) { return (q.get(k) || '').replace(/[^\w-]+/g, '-').slice(0, 40); }).filter(Boolean).join('_');
  try { if (v) sessionStorage.setItem('src', v); return v || sessionStorage.getItem('src') || ''; } catch (e) { return v; }
})();

/* ---------- MESSENGER: each button opens the page with a message already written ---------- */
var HI = 'Hi AUTOCASA! ';
function car(d) { return '\nKotse ko: ' + (d.car || ''); }
function at(d) { return d.branch ? ' sa ' + d.branch : ''; }
function say(d) {
  switch (d.msg) {
    case 'book': return HI + 'Gusto ko po magpa-book ng ' + (d.service || 'service') + at(d) + '.' + car(d);
    case 'quote': return HI + 'Magkano po ang ' + (d.need || 'service') + ' para sa kotse ko' + at(d) + '?' + car(d);
    case 'promo': return HI + 'Available pa po ba ang ' + d.promo + '?' + car(d);
    case 'parts': return HI + 'Gusto ko po umorder ng parts' + at(d) + '.' + car(d) + '\nParts na kailangan: ';
    case 'fleet': return HI + 'Gusto ko po ng fleet quotation para sa company vehicles namin.\nIlang units: ';
    case 'franchise': return HI + 'Interested po ako mag-franchise. Pa-send po ng details.\nPlanong location: ';
    case 'meeting': return HI + 'Gusto ko po mag-set ng meeting tungkol sa franchise.\nPlanong location: ';
  }
  return HI + 'May tanong po ako.';
}
function chat(text) { return 'https://m.me/' + CFG.messenger + '?' + (SRC ? 'ref=' + SRC + '&' : '') + 'text=' + encodeURIComponent(text); }
function aim(a, d) { a.href = chat(say(d)); a.target = '_blank'; a.rel = 'noopener'; a.dataset.msg = d.msg; }
$$('a[data-msg]').forEach(function (a) { aim(a, a.dataset); });
document.addEventListener('click', function (e) {
  var a = e.target.closest && e.target.closest('a[href^="https://m.me/"],a[href^="tel:"]');
  if (a) track('Contact', { content_name: a.dataset.msg || 'call' });
});

/* ---------- META PIXEL (only when an ID is set) ---------- */
if (CFG.pixel) {
  !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
  window.fbq('init', CFG.pixel); track('PageView');
}

/* ---------- REVEALS, COUNTERS ---------- */
seen($$('.rv,.rail'), function (n) { n.classList.add('in'); });
if (!calm) seen($$('.nums dd'), function (n) {
  var to = +n.dataset.n, sfx = n.dataset.s || '', t0 = 0;
  requestAnimationFrame(function f(t) {
    t0 = t0 || t; var p = Math.min(1, (t - t0) / 1300), v = Math.round(to * (1 - Math.pow(1 - p, 3)));
    n.textContent = v + (p === 1 ? sfx : ''); if (p < 1) requestAnimationFrame(f);
  });
}, { threshold: .6 });

/* ---------- BRAND LOGOS ---------- */
(function () {
  var ul = $('#mq');
  [0, 1].forEach(function (copy) {
    LOGOS.forEach(function (b) {
      var li = el('li', copy ? { 'aria-hidden': 'true' } : {});
      li.appendChild(el('img', { src: 'assets/l/' + b[0] + '.webp', width: b[1], height: b[2], alt: copy ? '' : b[3], loading: 'lazy' })); ul.appendChild(li);
    });
  });
})();

/* ---------- SELECT OPTIONS ---------- */
function fillServices(s) {
  s.appendChild(el('option', { value: '' }, 'Choose a service'));
  SERVICES.forEach(function (x) { s.appendChild(el('option', { value: x[0] }, x[1] ? x[0] + ' (' + x[1] + ')' : x[0])); });
}
function fillBranches(s) {
  s.appendChild(el('option', { value: '' }, 'Choose a branch'));
  AREAS.forEach(function (a) {
    var g = el('optgroup', { label: a.name });
    BRANCHES.forEach(function (b) { if (b.r === a.id) g.appendChild(el('option', { value: b.n }, b.n)); }); s.appendChild(g);
  });
}
fillServices($('#q-service'));
[$('#q-branch'), $('#b-sel')].forEach(fillBranches);

/* ---------- QUICK BAR ---------- */
(function () {
  var f = ['#q-service', '#q-branch', '#q-car'].map(function (q) { return $(q); }), go = $('#q-go');
  function set() { aim(go, { msg: 'book', service: f[0].value === 'Not sure, please advise' ? 'check-up' : f[0].value, branch: f[1].value, car: f[2].value.trim() }); }
  f.forEach(function (n) { n.addEventListener('input', set); n.addEventListener('change', set); }); set();
})();

/* ---------- BRANCHES: list on wide screens, dropdown on phones ---------- */
(function () {
  var list = $('#blist'), pick = $('#b-sel');
  pick.options[0].remove();
  function show(b) {
    $('#b-img').src = 'assets/b/' + b.id + '.webp'; $('#b-img').alt = 'AUTOCASA ' + b.n + ' branch';
    $('#b-name').textContent = b.n; $('#b-addr').textContent = b.a; $('#b-land').textContent = b.l;
    $('#b-tel').href = telLink(b.p); $('#b-tel span').textContent = b.p; aim($('#b-book'), { msg: 'book', branch: b.n });
    $('#b-dir').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('AUTOCASA ' + b.n);
    $$('button', list).forEach(function (n) { n.setAttribute('aria-pressed', n.dataset.b === b.id); }); pick.value = b.n;
    replay($('#bcard'), 'sw');
  }
  AREAS.forEach(function (a) {
    var d = el('div', {}); d.appendChild(el('h4', {}, a.name));
    BRANCHES.forEach(function (b) {
      if (b.r !== a.id) return; var n = el('button', { type: 'button', 'data-b': b.id, 'aria-pressed': 'false' }, b.t);
      n.addEventListener('click', function () { show(b); }); d.appendChild(n);
    });
    list.appendChild(d);
  });
  pick.addEventListener('change', function () { show(BRANCHES.filter(function (b) { return b.n === pick.value; })[0]); });
  show(BRANCHES[0]);
})();

/* ---------- SCROLL BAR WITH THE CAR ---------- */
(function () {
  var p = $('#prog'), wait = false;
  function set() { wait = false; var d = document.documentElement, m = d.scrollHeight - innerHeight; p.style.setProperty('--s', m > 0 ? Math.min(1, Math.max(0, scrollY / m)).toFixed(4) : 0); }
  addEventListener('scroll', function () { if (!wait) { wait = true; requestAnimationFrame(set); } }, { passive: true }); addEventListener('resize', set); set();
})();

/* ---------- MOUSE: a wheel rolls behind the pointer and turns into a nut on anything clickable ---------- */
(function () {
  if (calm || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  var box = el('div', { 'class': 'roll', 'aria-hidden': 'true' }), mx = 0, my = 0, x = 0, y = 0, rot = 0, turn = 0, hit = null, raf = 0, away = true, idle = 0;
  box.innerHTML = '<i class="rw"><svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="19.4" stroke="#fff" stroke-opacity=".6"/><circle cx="20" cy="20" r="17.8" stroke="#0d0d0e" stroke-width="2.6" stroke-dasharray="3.4 2.2"/><circle cx="20" cy="20" r="14.4" stroke="#0d0d0e" stroke-width="5.6"/><circle cx="20" cy="20" r="10.8" fill="#2b2b30" stroke="#e4e4e9" stroke-width="2"/><path d="M20 20V10M20 20l9.5-3.1M20 20l5.9 8.1M20 20l-5.9 8.1M20 20l-9.5-3.1" stroke="#e4e4e9" stroke-width="2.8"/><circle cx="20" cy="20" r="3.6" fill="#e50911"/></svg></i>' +
    '<i class="rn"><svg viewBox="0 0 52 52" fill="none" stroke-linejoin="round"><path d="M26 4L45 15V37L26 48 7 37V15Z" stroke="#0d0d0e" stroke-width="6"/><path d="M26 4L45 15V37L26 48 7 37V15Z" stroke="#fff" stroke-width="3"/></svg></i>';
  document.body.appendChild(box);
  var wheel = $('.rw svg', box);
  function frame() {
    var tx = mx + (hit ? 0 : 27), ty = my + (hit ? 0 : 30), dx = (tx - x) * .2, dy = (ty - y) * .2;
    x += dx; y += dy; rot += dx * 3.8;
    box.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)'; wheel.style.transform = 'rotate(' + rot.toFixed(1) + 'deg)';
    raf = Math.abs(tx - x) + Math.abs(ty - y) > .3 ? requestAnimationFrame(frame) : 0;
  }
  /* the wheel fades when the mouse rests, so it never covers what is being read */
  function hide() { box.classList.remove('on'); }
  function tighten() { turn += 60; box.style.setProperty('--t', turn + 'deg'); }
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') { box.classList.remove('on'); return; }
    var t = e.target.closest ? e.target : document.body, typing = t.closest('input,textarea'), now = t.closest('a,button,summary,select');
    if (away) { x = e.clientX; y = e.clientY; away = false; }
    mx = e.clientX; my = e.clientY; if (now && now !== hit) tighten(); hit = now;
    box.classList.toggle('nut', !!now); box.classList.toggle('on', !typing); clearTimeout(idle); idle = setTimeout(hide, 650); if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  document.addEventListener('pointerdown', function () { box.classList.add('dn'); if (hit) tighten(); });
  ['pointerup', 'pointercancel'].forEach(function (n) { document.addEventListener(n, function () { box.classList.remove('dn'); }); });
  document.documentElement.addEventListener('mouseleave', function () { hide(); away = true; });
})();

/* ---------- MOBILE BAR, ACTIVE MENU ---------- */
if ('IntersectionObserver' in window) {
  var past = false, atForm = false, bar = $('#sticky'), sync = function () { var on = past && !atForm; bar.classList.toggle('show', on); bar.inert = !on; };
  new IntersectionObserver(function (e) { past = !e[0].isIntersecting; sync(); }, { rootMargin: '-70px 0px 0px 0px' }).observe($('.hero .acts'));
  new IntersectionObserver(function (e) { atForm = e[0].isIntersecting; sync(); }, { threshold: 0, rootMargin: '-20% 0px -20% 0px' }).observe($('#book'));
  var links = $$('nav a'), io = new IntersectionObserver(function (es) { es.forEach(function (e) { links.forEach(function (a) { if (a.hash === '#' + e.target.id) a.classList.toggle('on', e.isIntersecting); }); }); }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(function (a) { io.observe($(a.hash)); });
}
})();
