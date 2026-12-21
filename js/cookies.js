/* Funeraria Alto Mayo · aviso de cookies.
   Google Analytics (vía Google Tag Manager GTM-MT3QJSM4) solo se carga si la persona acepta.
   La elección se guarda en este navegador (localStorage "am-cookies": "si" o "no"). */
(function () {
  var CLAVE = 'am-cookies', GTM = 'GTM-MT3QJSM4';
  function leer() { try { return localStorage.getItem(CLAVE); } catch (e) { return null; } }
  function guardar(v) { try { localStorage.setItem(CLAVE, v); } catch (e) {} }

  function cargarAnalytics() {
    if (window.__amGtm) return;
    window.__amGtm = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
  }

  function borrarCookiesAnalytics() {
    var host = location.hostname, dominios = ['', host, '.' + host, '.' + host.replace(/^www\./, '')];
    document.cookie.split(';').forEach(function (c) {
      var nombre = c.split('=')[0].trim();
      if (/^_ga/.test(nombre)) dominios.forEach(function (d) {
        document.cookie = nombre + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
      });
    });
  }

  function mostrarAviso() {
    if (document.getElementById('ck-aviso')) return;
    var aviso = document.createElement('div');
    aviso.id = 'ck-aviso';
    aviso.className = 'ck-aviso';
    aviso.setAttribute('role', 'region');
    aviso.setAttribute('aria-label', 'Aviso de cookies');
    aviso.innerHTML = '<p>Con tu permiso usamos cookies de Google Analytics para saber cómo se usa esta web. <a href="legal.html#cookies">Más información</a></p>' +
      '<div class="ck-botones"><button type="button" class="ck-no">Rechazar</button><button type="button" class="ck-si">Aceptar</button></div>';
    document.body.appendChild(aviso);
    aviso.querySelector('.ck-si').addEventListener('click', function () {
      guardar('si'); aviso.remove(); cargarAnalytics();
    });
    aviso.querySelector('.ck-no').addEventListener('click', function () {
      var antes = leer();
      guardar('no'); aviso.remove(); borrarCookiesAnalytics();
      if (antes === 'si' && window.__amGtm) location.reload();
    });
  }

  // Para el botón "Cambiar mi elección de cookies" de la página legal.
  window.amCookies = mostrarAviso;

  var eleccion = leer();
  if (eleccion === 'si') cargarAnalytics();
  else if (eleccion !== 'no') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mostrarAviso);
    else mostrarAviso();
  }
})();
