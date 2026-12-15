// ---- SETTINGS: edit here, nothing else needs touching ------------------------------------------
var SADU = {
  SHOP_URL: '',        // when the online shop is ready, put its address here, e.g. 'https://shop.alsadu.co'
  WHATSAPP: '',        // digits only with country code, e.g. '9665XXXXXXXX'
  PHONE: '+966 55 003 1480',           // e.g. '+966 5X XXX XXXX'
  EMAIL: 'support@alsadu.co',           // e.g. 'hello@alsadu.co'
  ADDRESS_AR: '', ADDRESS_EN: '',
  HOURS_AR: '', HOURS_EN: '',
  LEGAL: ''            // company legal name / CR / VAT, shown in the footer if filled
};
// -------------------------------------------------------------------------------------------------
(function () {
  var d = document, h = d.documentElement;
  function setLang(l) { h.lang = l; h.dir = l === 'ar' ? 'rtl' : 'ltr'; try { localStorage.setItem('lang', l); } catch (e) {} }
  var saved; try { saved = localStorage.getItem('lang'); } catch (e) {}
  setLang(saved || 'ar');
  d.getElementById('lang').onclick = function () { setLang(h.lang === 'ar' ? 'en' : 'ar'); };
  var nav = d.getElementById('nav'), bg = d.getElementById('burger');
  bg.onclick = function () { var o = nav.classList.toggle('open'); bg.setAttribute('aria-expanded', o); };
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); bg.setAttribute('aria-expanded', false); } });
  d.getElementById('yr').textContent = new Date().getFullYear();

  if (SADU.SHOP_URL) {                       // shop is live: tab and buttons go straight to it
    ['shoptab', 'hero-shop', 'shop-cta'].forEach(function (id) { var a = d.getElementById(id); a.href = SADU.SHOP_URL; });
    var s = d.querySelector('.soon'); if (s) s.remove();
    d.getElementById('hero-shop').innerHTML = '<span class="ar">تسوّق الآن</span><span class="en">Shop now</span>';
    d.getElementById('shop-cta').innerHTML = '<span class="ar">زيارة المتجر</span><span class="en">Visit the shop</span>';
    d.querySelector('#shop h2').innerHTML = '<span class="ar">متجر السدو الإلكتروني</span><span class="en">The Sadu online shop</span>';
    d.querySelector('#shop p').innerHTML = '<span class="ar">اطلب منتجاتك الآن وتصلك أينما كنت.</span><span class="en">Order your products now, delivered wherever you are.</span>';
  }

  var rows = [
    [SADU.WHATSAPP, 'واتساب', 'WhatsApp', 'https://wa.me/' + SADU.WHATSAPP, SADU.WHATSAPP],
    [SADU.PHONE, 'الهاتف', 'Phone', 'tel:' + SADU.PHONE.replace(/\s/g, ''), SADU.PHONE],
    [SADU.EMAIL, 'البريد الإلكتروني', 'Email', 'mailto:' + SADU.EMAIL, SADU.EMAIL],
    [SADU.ADDRESS_AR || SADU.ADDRESS_EN, 'العنوان', 'Address', '', null],
    [SADU.HOURS_AR || SADU.HOURS_EN, 'ساعات العمل', 'Hours', '', null]
  ], ul = d.getElementById('contact-list'), n = 0;
  function esc(t) { var e = d.createElement('i'); e.textContent = t; return e.innerHTML; }
  rows.forEach(function (r, i) {
    if (!r[0]) return; n++;
    var val = r[4] ? '<a href="' + esc(r[3]) + '" dir="ltr">' + esc(r[4]) + '</a>'
      : '<span class="ar">' + esc(i === 3 ? SADU.ADDRESS_AR || SADU.ADDRESS_EN : SADU.HOURS_AR || SADU.HOURS_EN) + '</span><span class="en">' + esc(i === 3 ? SADU.ADDRESS_EN || SADU.ADDRESS_AR : SADU.HOURS_EN || SADU.HOURS_AR) + '</span>';
    ul.insertAdjacentHTML('beforeend', '<li><small><span class="ar">' + r[1] + '</span><span class="en">' + r[2] + '</span></small>' + val + '</li>');
  });
  if (n) d.getElementById('contact-empty').remove();
  if (SADU.LEGAL) d.getElementById('legal').textContent = SADU.LEGAL; else d.getElementById('legal').remove();
  if (SADU.WHATSAPP && !SADU.SHOP_URL) d.getElementById('shop-cta').href = 'https://wa.me/' + SADU.WHATSAPP;
})();
