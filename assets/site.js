// ---- SETTINGS: edit here, nothing else needs touching ------------------------------------------
var SADU = {
  SHOP_URL: '',        // when the online shop or app is ready, put its address here, e.g. 'https://shop.alsadu.co'
  WHATSAPP: '',        // digits only with country code, e.g. '9665XXXXXXXX'
  PHONE: '+966 55 003 1480',
  EMAIL: 'support@alsadu.co',
  ADDRESS_AR: '', ADDRESS_EN: '',
  HOURS_AR: '', HOURS_EN: ''
};
// -------------------------------------------------------------------------------------------------
(function () {
  var d = document, h = d.documentElement, reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function setLang(l) { h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr'; try { localStorage.setItem('lang', l); } catch (e) {} }
  var saved; try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved || 'ar');
  d.getElementById('lang').onclick = function () { setLang(h.lang === 'ar' ? 'en' : 'ar'); };
  var nav = d.getElementById('nav'), bg = d.getElementById('burger'), top = d.getElementById('top');
  bg.onclick = function () { var o = nav.classList.toggle('open'); bg.setAttribute('aria-expanded', o); };
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); bg.setAttribute('aria-expanded', false); } });
  d.getElementById('yr').textContent = new Date().getFullYear();
  function onScroll() { top.classList.toggle('scrolled', scrollY > 12); } onScroll(); addEventListener('scroll', onScroll, { passive: true });

  // scrolling product strip (two copies for a seamless loop)
  var words = [['لمبات إنارة', 'LED bulbs'], ['كيابل وأسلاك', 'Cables & wires'], ['مفاتيح ومقابس', 'Switches & sockets'], ['مواسير ووصلات', 'Pipes & fittings'], ['خلاطات', 'Taps & mixers'], ['محابس', 'Valves'], ['نباتات داخلية', 'Indoor plants'], ['أصص', 'Pots'], ['بذور وتربة', 'Seeds & soil'], ['أدوات', 'Tools']],
    ico = ['bolt', 'drop', 'leaf'], strip = '';
  for (var r = 0; r < 2; r++) words.forEach(function (w, i) { strip += '<span><span class="ar">' + w[0] + '</span><span class="en">' + w[1] + '</span><img src="/assets/img/icon-' + ico[i % 3] + '-cream.svg" alt=""></span>'; });
  d.getElementById('marq').innerHTML = strip;

  // reveal on scroll
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    rv.forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); else io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // soft glow that follows the mouse on cards
  d.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var b = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - b.left) + 'px'); c.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
  });

  // shop address: once set, every shop button goes straight there
  if (SADU.SHOP_URL) {
    ['shoptab', 'hero-shop', 'shop-cta', 'shop-cta2'].forEach(function (id) { var a = d.getElementById(id); if (a) a.href = SADU.SHOP_URL; });
    var s = d.querySelector('.soon'); if (s) s.remove();
    d.getElementById('hero-shop').innerHTML = '<span class="ar">تسوّق الآن</span><span class="en">Shop now</span>';
    d.getElementById('shop-cta').innerHTML = '<span class="ar">افتح المتجر</span><span class="en">Open the shop</span>';
    d.getElementById('shop-cta2').innerHTML = '<span class="ar">زيارة المتجر</span><span class="en">Visit the shop</span>';
    d.querySelector('#shop h2').innerHTML = '<span class="ar">متجر السدو الإلكتروني</span><span class="en">The Sadu online shop</span>';
    d.querySelector('#shop p').innerHTML = '<span class="ar">اطلب منتجاتك الآن وتصلك أينما كنت.</span><span class="en">Order your products now, delivered wherever you are.</span>';
  }

  // contact cards
  function esc(t) { var e = d.createElement('i'); e.textContent = t; return e.innerHTML; }
  var ul = d.getElementById('contact-list');
  [[SADU.PHONE, 'الهاتف', 'Phone', 'tel:' + SADU.PHONE.replace(/\s/g, '')], [SADU.WHATSAPP, 'واتساب', 'WhatsApp', 'https://wa.me/' + SADU.WHATSAPP], [SADU.EMAIL, 'البريد الإلكتروني', 'Email', 'mailto:' + SADU.EMAIL]].forEach(function (r) {
    if (r[0]) ul.insertAdjacentHTML('beforeend', '<li class="rv in"><small><span class="ar">' + r[1] + '</span><span class="en">' + r[2] + '</span></small><a href="' + esc(r[3]) + '" dir="ltr">' + esc(r[0]) + '</a></li>');
  });
  [[SADU.ADDRESS_AR || SADU.ADDRESS_EN, 'العنوان', 'Address', SADU.ADDRESS_AR || SADU.ADDRESS_EN, SADU.ADDRESS_EN || SADU.ADDRESS_AR], [SADU.HOURS_AR || SADU.HOURS_EN, 'ساعات العمل', 'Hours', SADU.HOURS_AR || SADU.HOURS_EN, SADU.HOURS_EN || SADU.HOURS_AR]].forEach(function (r) {
    if (r[0]) ul.insertAdjacentHTML('beforeend', '<li class="rv in"><small><span class="ar">' + r[1] + '</span><span class="en">' + r[2] + '</span></small><span class="ar">' + esc(r[3]) + '</span><span class="en">' + esc(r[4]) + '</span></li>');
  });
  if (SADU.PHONE && !SADU.SHOP_URL && !SADU.WHATSAPP) { var c = d.getElementById('shop-cta'); if (c) c.href = 'mailto:' + SADU.EMAIL + '?subject=Sadu'; }
  if (SADU.WHATSAPP && !SADU.SHOP_URL) { ['shop-cta', 'shop-cta2'].forEach(function (id) { var a = d.getElementById(id); if (a) a.href = 'https://wa.me/' + SADU.WHATSAPP; }); }

  // background: slowly drifting network of dots
  var cv = d.getElementById('bg'), cx = cv.getContext('2d'), W, H, P = [], N = 46, run = !reduce;
  function size() { var r = devicePixelRatio || 1; W = innerWidth; H = innerHeight; cv.width = W * r; cv.height = H * r; cx.setTransform(r, 0, 0, r, 0, 0); }
  function init() { P = []; for (var i = 0; i < N; i++) P.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 }); }
  function draw() {
    cx.clearRect(0, 0, W, H);
    for (var i = 0; i < N; i++) {
      var a = P[i]; a.x += a.vx; a.y += a.vy; if (a.x < 0 || a.x > W) a.vx *= -1; if (a.y < 0 || a.y > H) a.vy *= -1;
      for (var j = i + 1; j < N; j++) { var b = P[j], dx = a.x - b.x, dy = a.y - b.y, dist = Math.sqrt(dx * dx + dy * dy); if (dist < 150) { cx.strokeStyle = 'rgba(217,201,184,' + (.16 * (1 - dist / 150)) + ')'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke(); } }
      cx.fillStyle = 'rgba(224,72,91,.55)'; cx.beginPath(); cx.arc(a.x, a.y, 1.8, 0, 6.3); cx.fill();
    }
    if (run) requestAnimationFrame(draw);
  }
  size(); init(); draw(); addEventListener('resize', function () { size(); init(); if (!run) draw(); });
  d.addEventListener('visibilitychange', function () { run = !reduce && !d.hidden; if (run) draw(); });
})();
