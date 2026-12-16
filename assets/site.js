// ---- SETTINGS: edit here, nothing else needs touching ------------------------------------------
var SADU = {
  SHOP_URL: '',        // when the online shop or app is ready, put its address here, e.g. 'https://shop.alsadu.co'
  WHATSAPP: '966550031480',        // digits only with country code, e.g. '9665XXXXXXXX'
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
  var nav = d.getElementById('nav'), bg = d.getElementById('burger');
  bg.onclick = function () { var o = nav.classList.toggle('open'); bg.setAttribute('aria-expanded', o); };
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); bg.setAttribute('aria-expanded', false); } });
  d.getElementById('yr').textContent = new Date().getFullYear();

  // scrolling product strip (two copies for a seamless loop)
  var words = [['لمبات إنارة', 'LED bulbs'], ['كيابل وأسلاك', 'Cables & wires'], ['مفاتيح ومقابس', 'Switches & sockets'], ['مواسير ووصلات', 'Pipes & fittings'], ['خلاطات', 'Taps & mixers'], ['محابس', 'Valves'], ['نباتات داخلية', 'Indoor plants'], ['أصص', 'Pots'], ['بذور وتربة', 'Seeds & soil'], ['أدوات', 'Tools']],
    ico = ['bolt', 'drop', 'leaf'], strip = '';
  for (var r = 0; r < 2; r++) words.forEach(function (w, i) { strip += '<span><span class="ar">' + w[0] + '</span><span class="en">' + w[1] + '</span><i class="ico ico-' + ico[i % 3] + '"></i></span>'; });
  d.getElementById('marq').innerHTML = strip;

  // reveal on scroll
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    rv.forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); else io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  // soft glow that follows the mouse on cards
  if (matchMedia('(hover:hover)').matches) d.querySelectorAll('.card').forEach(function (c) {
    c.addEventListener('pointermove', function (e) { var b = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - b.left) + 'px'); c.style.setProperty('--my', (e.clientY - b.top) + 'px'); });
  });

  // shop address: once set, every shop button goes straight there
  if (SADU.SHOP_URL) {
    ['shoptab', 'shoptab2', 'hero-shop', 'shop-cta', 'shop-cta2'].forEach(function (id) { var a = d.getElementById(id); if (a) a.href = SADU.SHOP_URL; });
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
  [[SADU.PHONE, 'الهاتف', 'Phone', 'tel:' + SADU.PHONE.replace(/\s/g, '')], [SADU.WHATSAPP && SADU.PHONE, 'واتساب', 'WhatsApp', 'https://wa.me/' + SADU.WHATSAPP], [SADU.EMAIL, 'البريد الإلكتروني', 'Email', 'mailto:' + SADU.EMAIL]].forEach(function (r) {
    if (r[0]) ul.insertAdjacentHTML('beforeend', '<li class="rv in"><small><span class="ar">' + r[1] + '</span><span class="en">' + r[2] + '</span></small><a href="' + esc(r[3]) + '" dir="ltr">' + esc(r[0]) + '</a></li>');
  });
  [[SADU.ADDRESS_AR || SADU.ADDRESS_EN, 'العنوان', 'Address', SADU.ADDRESS_AR || SADU.ADDRESS_EN, SADU.ADDRESS_EN || SADU.ADDRESS_AR], [SADU.HOURS_AR || SADU.HOURS_EN, 'ساعات العمل', 'Hours', SADU.HOURS_AR || SADU.HOURS_EN, SADU.HOURS_EN || SADU.HOURS_AR]].forEach(function (r) {
    if (r[0]) ul.insertAdjacentHTML('beforeend', '<li class="rv in"><small><span class="ar">' + r[1] + '</span><span class="en">' + r[2] + '</span></small><span class="ar">' + esc(r[3]) + '</span><span class="en">' + esc(r[4]) + '</span></li>');
  });
  if (SADU.PHONE && !SADU.SHOP_URL && !SADU.WHATSAPP) { var c = d.getElementById('shop-cta'); if (c) c.href = 'mailto:' + SADU.EMAIL + '?subject=Sadu'; }
  if (SADU.WHATSAPP && !SADU.SHOP_URL) { ['shop-cta', 'shop-cta2'].forEach(function (id) { var a = d.getElementById(id); if (a) a.href = 'https://wa.me/' + SADU.WHATSAPP; }); }

  // floating WhatsApp button
  if (SADU.WHATSAPP) {
    var wa = d.createElement('a'); wa.className = 'wa'; wa.href = 'https://wa.me/' + SADU.WHATSAPP; wa.target = '_blank'; wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'WhatsApp');
    wa.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';
    d.body.appendChild(wa);
  }

  // light / dark mode (the page already picked one before it painted)
  var tb = d.getElementById('theme'), tc = d.querySelector('meta[name=theme-color]');
  tb.onclick = function () {
    var t = h.dataset.theme === 'light' ? 'dark' : 'light';
    h.classList.add('tt'); h.dataset.theme = t; tc.content = t === 'light' ? '#F8F4ED' : '#0B0809';
    try { localStorage.setItem('theme', t); } catch (e) {}
    setTimeout(function () { h.classList.remove('tt'); }, 450);
  };
})();
