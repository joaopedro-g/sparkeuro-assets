(function () {
'use strict';
var W = window, D = document, H = D.documentElement;
if (W.__CB_APP) { W.__CB_APP.sync(); return; }
var APP = W.__CB_APP = {};
var BRAND = 'SPARK EURO';
var DEF = {"contato.email":["hello@sparkeuro.com","",""],"topo.aviso1":["Free delivery over £50","",""],"topo.aviso2":["Delivery across the UK and Europe","",""],"topo.aviso3":["14 days to change your mind","",""],"inicio.capa.chamada":["Little details. Beautiful moments.","",""],"inicio.capa.titulo":["Your beauty.|*Your light.*","",""],"inicio.capa.texto":["Delicate jewellery for every moment.","",""],"inicio.capa.botao":["Discover your spark","","/shop-all"],"inicio.faixa.titulo":["Find your everyday sparkle","",""],"inicio.colecoes.titulo":["Shop by occasion","",""],"inicio.bestsellers.titulo":["Bestsellers","","/bestsellers"],"inicio.historia.titulo":["Every woman has a light of her own","","/our-story"],"inicio.historia.texto":["We believe every woman has a light of her own. SPARK EURO celebrates that beauty with delicate, timeless jewellery for everyday moments and unforgettable occasions. Because shining is not about being noticed by everyone, but about recognising the beauty that is already within you.","",""],"inicio.newsletter.titulo":["Little treasures, sent to your inbox","",""],"inicio.newsletter.texto":["New arrivals and thoughtful gift ideas. No spam, unsubscribe any time.","",""],"cat.everyday":["Everyday Glow","","/everyday-glow"],"cat.office":["Office Elegance","","/office-elegance"],"cat.evening":["Evening Spark","","/evening-spark"],"cat.timeless":["Timeless Moments","","/timeless-moments"],"cat.gift":["Made for Her","","/made-for-her"],"cat.everyday.texto":["Light, versatile pieces for every day.","",""],"cat.office.texto":["Small earrings, fine chains and quiet professional polish.","",""],"cat.evening.texto":["Dinners, parties and birthdays, with a little sparkle.","",""],"cat.timeless.texto":["Weddings and celebrations, with pearls and cubic zirconia.","",""],"cat.gift.texto":["Initials, hearts and gifts with real meaning.","",""],"pilar.1":["Affordable elegance","",""],"pilar.2":["Versatile for work, life and special days","",""],"pilar.3":["Packed with care, delivered across the UK","",""],"historia.titulo":["Our story","",""],"historia.texto":["SPARK EURO is a boutique for women who love jewellery that feels personal.|| We believe every woman has a light of her own. Our pieces are delicate, timeless and made to be worn every day, from the desk to the dinner table.|| Affordable elegance is our promise: beautiful jewellery at a price that makes sense for everyday life.","",""],"entrega.texto":["**Delivery.** Orders are dispatched within 1–3 working days. UK delivery is free on orders over £50.|| **Returns.** You have 14 days to change your mind from the day you receive your order, under the Consumer Contracts Regulations 2013. Items must be unworn and in their original packaging.","",""],"cuidado.texto":["Questions about your order, sizing or materials? Write to us at {email} and we will reply within 2 working days.","",""],"legal.texto":["These terms apply to every order placed on sparkeuro.com. Please read them before ordering. They do not affect your statutory rights as a consumer.|| Seller details: [a inserir: nome legal e endereço do vendedor].","",""],"rodape.texto":["Little details. Beautiful moments.","",""]};
var LOGO_TXT = '<span class="cb-logo__txt">SPARK EURO</span>';
function cv(k, i) { var r = DEF[k]; return r ? (r[i] || '') : ''; }
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fmt(s) {
return esc(s)
.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) { return '<a href="' + u + '">' + t + '</a>'; })
.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
.replace(/\*([^*]+)\*/g, '<em>$1</em>')
.replace(/\{email\}/g, '<a class="cb-mail" href="mailto:' + esc(cv('contato.email', 0)) + '">' + esc(cv('contato.email', 0)) + '</a>')
.replace(/\|/g, '<br>');
}
function tx(k) { return fmt(cv(k, 0)); }
function paras(k) {
return String(cv(k, 0)).split(/\|\|/).filter(function (p) { return p.trim(); })
.map(function (p) { return '<p>' + fmt(p.trim()).replace(/\|/g, '<br>') + '</p>'; }).join('');
}
function lk(k) { return esc(cv(k, 2) || '#'); }
var OWN = {
'/our-story': 'about', '/customer-care': 'care', '/delivery-and-returns': 'delivery', '/terms-and-conditions': 'terms'
};
var COLS = [['everyday', '/everyday-glow'], ['office', '/office-elegance'], ['evening', '/evening-spark'],
['timeless', '/timeless-moments'], ['gift', '/made-for-her']];
var NAV = [
['New In', '/new-in'], ['Bestsellers', '/bestsellers'], ['Jewellery', '/shop-all'], ['Occasions', '/shop-all'], ['Gifts', '/made-for-her']
];
function path() { try { return decodeURIComponent(location.pathname).replace(/\/+$/, ''); } catch (e) { return location.pathname; } }
function route() {
var p = path();
if (p === '' || p === '/home') return 'home';
if (OWN[p]) return OWN[p];
return 'page';
}
function $(s, r) { return (r || D).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
function barHTML() {
return '<div class="cb-bar__track">' +
'<span class="cb-bar__msg is-on">' + tx('topo.aviso1') + '</span>' +
'<span class="cb-bar__msg">' + tx('topo.aviso2') + '</span>' +
'<span class="cb-bar__msg">' + tx('topo.aviso3') + '</span></div>';
}
function headerHTML() {
return '<div class="cb-wrap cb-nav"><a class="cb-logo" href="/" aria-label="SPARK EURO home">' + LOGO_TXT + '</a>' +
'<nav class="cb-nav__links" aria-label="Main">' + NAV.map(function (n) { return '<a href="' + esc(n[1]) + '">' + esc(n[0]) + '</a>'; }).join('') + '</nav>' +
'<div class="cb-nav__tools"><a href="/account/my-orders">Account</a><a href="/cart-page">Bag</a></div></div>';
}
function footerHTML() {
return '<div class="cb-wrap cb-foot__grid">' +
'<div><h4>' + BRAND + '</h4><p>' + tx('rodape.texto') + '</p></div>' +
'<div><h4>Shop</h4><ul>' + COLS.map(function (c) { return '<li><a href="' + c[1] + '">' + esc(cv('cat.' + c[0], 0)) + '</a></li>'; }).join('') + '</ul></div>' +
'<div><h4>Help</h4><ul><li><a href="/delivery-and-returns">Delivery &amp; returns</a></li><li><a href="/customer-care">Customer care</a></li><li><a href="/terms-and-conditions">Terms &amp; conditions</a></li><li><a href="/our-story">Our story</a></li></ul></div>' +
'<div><h4>Contact</h4><ul><li>' + fmt('{email}') + '</li></ul></div></div>' +
'<div class="cb-wrap cb-foot__bot"><span>© ' + new Date().getFullYear() + ' ' + BRAND + '</span><span>Prices in GBP (£)</span></div>';
}
function homeHTML() {
return '<section class="cb-hero"><div class="cb-hero__copy"><div class="cb-hero__box">' +
'<p class="cb-eyebrow">' + tx('inicio.capa.chamada') + '</p><h1>' + tx('inicio.capa.titulo') + '</h1>' +
'<p>' + tx('inicio.capa.texto') + '</p>' +
'<a class="cb-btn cb-btn--dark" href="' + lk('inicio.capa.botao') + '">' + tx('inicio.capa.botao') + '</a></div></div></section>' +
'<section class="cb-sec"><div class="cb-wrap"><h2 class="cb-h2">' + tx('inicio.colecoes.titulo') + '</h2><div class="cb-cats">' +
COLS.map(function (c) { return '<a class="cb-cat" href="' + c[1] + '"><span>' + esc(cv('cat.' + c[0], 0)) + '</span><small>' + esc(cv('cat.' + c[0] + '.texto', 0)) + '</small></a>'; }).join('') +
'</div></div></section>' +
'<section class="cb-sec cb-sec--tight"><div class="cb-wrap cb-story"><h2 class="cb-h2">' + tx('inicio.historia.titulo') + '</h2>' + paras('inicio.historia.texto') +
'<a class="cb-link" href="/shop-all">' + esc('Shop the collection') + '</a></div></section>' +
'<section class="cb-sec cb-sec--tight"><div class="cb-wrap cb-pillars">' + [1, 2, 3].map(function (i) { return '<p>' + tx('pilar.' + i) + '</p>'; }).join('') + '</div></section>' +
'<section class="cb-sec cb-sec--tight cb-news"><div class="cb-wrap"><h2 class="cb-h2">' + tx('inicio.newsletter.titulo') + '</h2><p>' + tx('inicio.newsletter.texto') + '</p></div></section>';
}
function pageHTML(r) {
var m = {
about: ['historia.titulo', 'historia.texto'],
care: ['Customer care', 'cuidado.texto'],
delivery: ['Delivery & returns', 'entrega.texto'],
terms: ['Terms & conditions', 'legal.texto']
}[r];
var title = m[0].indexOf('.') > -1 ? cv(m[0], 0) : m[0];
return '<section class="cb-sec cb-sec--col"><div class="cb-wrap cb-doc"><h1 class="cb-h1">' + esc(title) + '</h1>' + paras(m[1]) + '</div></section>';
}
function mount() {
if (!$('#cb-bar')) {
var bar = D.createElement('div'); bar.id = 'cb-bar'; bar.setAttribute('role', 'region'); bar.setAttribute('aria-label', 'Announcements'); bar.innerHTML = barHTML(); D.body.insertBefore(bar, D.body.firstChild);
}
if (!$('#cb-header')) {
var hd = D.createElement('header'); hd.id = 'cb-header'; hd.innerHTML = headerHTML(); D.body.insertBefore(hd, D.body.firstChild.nextSibling);
var sp = D.createElement('div'); sp.id = 'cb-spacer'; D.body.insertBefore(sp, hd.nextSibling);
}
var r = route();
var main = $('#cb-main') || D.createElement('main');
main.id = 'cb-main';
main.innerHTML = r === 'home' ? homeHTML() : (r === 'page' ? '' : pageHTML(r));
if (!main.parentNode) D.body.appendChild(main);
var ft = $('#cb-footer') || D.createElement('footer');
ft.id = 'cb-footer'; ft.className = 'cb-foot'; ft.innerHTML = footerHTML();
if (!ft.parentNode) D.body.appendChild(ft);
H.classList.add('cb-on');
H.classList.toggle('cb-r-home', r === 'home');
H.classList.toggle('cb-r-own', r !== 'home' && r !== 'page');
H.classList.toggle('cb-r-page', r === 'page');
H.classList.add('cb-ready');
$$('.cb-nav__links a').forEach(function (a) { a.classList.toggle('is-here', a.getAttribute('href') === path()); });
}
APP.sync = mount;
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', mount); else mount();
})();