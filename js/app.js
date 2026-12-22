/* NEXO · maqueta navegable (sin servidor: todo son datos de ejemplo en este archivo) */
(function () {
  'use strict';

  /* ---------- Iconos (SVG en línea) ---------- */
  var P = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
    route: '<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>',
    ticket: '<path d="M3 9V6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5V9a3 3 0 0 0 0 6v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5V15a3 3 0 0 0 0-6Z"/><path d="M14 5v2.5M14 11v2M14 16.5V19"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    help: '<path d="M4 13v-1a8 8 0 0 1 16 0v1"/><rect x="2.5" y="13" width="4.5" height="6.5" rx="1.5"/><rect x="17" y="13" width="4.5" height="6.5" rx="1.5"/><path d="M19.5 19.5c0 1.5-2 2.5-5 2.5"/>',
    bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v2.5M16 18v2.5"/><circle cx="8" cy="14.5" r=".6"/><circle cx="16" cy="14.5" r=".6"/>',
    phone: '<path d="M21 16.5v3a2 2 0 0 1-2.2 2A19 19 0 0 1 2.5 5.200 2 2 0 0 1 4.500 3h3a2 2 0 0 1 2 1.700c.1 1 .4 1.900.7 2.800a2 2 0 0 1-.5 2.100L8.500 10.900a16 16 0 0 0 4.600 4.600l1.300-1.200a2 2 0 0 1 2.100-.5c.9.300 1.800.6 2.800.7a2 2 0 0 1 1.700 2Z"/>',
    chat: '<path d="M21 11.5a8.500 8.500 0 0 1-12.600 7.400L3 20.500l1.600-5A8.500 8.500 0 1 1 21 11.500Z"/><path d="M8.500 11.500h.01M12 11.500h.01M15.500 11.500h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    chev: '<path d="M9 5l7 7-7 7"/>',
    check: '<path d="M4.500 12.500l5 5 10-11"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21Z"/><circle cx="12" cy="9.500" r="2.500"/>',
    seat: '<path d="M6 4v9a3 3 0 0 0 3 3h8"/><path d="M6 11h8a3 3 0 0 1 3 3v6M9 16v4"/>',
    send: '<path d="M21 3 10.500 13.500"/><path d="M21 3l-6.500 18-4-7.500L3 9.500 21 3Z"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v4.500A1.500 1.500 0 0 1 16.500 20h-11A1.500 1.500 0 0 1 4 18.500v-11A1.500 1.500 0 0 1 5.500 6H10"/>',
    guitar: '<path d="M14.500 9.500 20 4M18 2.500 21.500 6"/><path d="M12.500 8a4 4 0 0 0-5 1.500c-.6 1-1.500 1.200-2.500 1.500a4.500 4.500 0 1 0 8 8c.3-1 .5-1.900 1.500-2.500a4 4 0 0 0 1.500-5"/><circle cx="9.500" cy="14.500" r="1.500"/>',
    wave: '<path d="M2 8c2.500 0 2.500-2 5-2s2.500 2 5 2 2.500-2 5-2 2.500 2 5 2"/><path d="M2 13c2.500 0 2.500-2 5-2s2.500 2 5 2 2.500-2 5-2 2.500 2 5 2"/><path d="M2 18c2.500 0 2.500-2 5-2s2.500 2 5 2 2.500-2 5-2 2.500 2 5 2"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[name] + '</svg>';
  }
  var LOGO = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="#fff"/><path d="M10 22V10l12 12V10" fill="none" stroke="#167EBE" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- Datos de ejemplo ---------- */
  var CITIES = {
    coruna: { n: 'A Coruña', ll: [43.3623, -8.4115] },
    lugo: { n: 'Lugo', ll: [43.0097, -7.5568] },
    santiago: { n: 'Santiago', ll: [42.8782, -8.5448] },
    vigo: { n: 'Vigo', ll: [42.2406, -8.7207] },
    ourense: { n: 'Ourense', ll: [42.3358, -7.8639] },
    pontevedra: { n: 'Pontevedra', ll: [42.4310, -8.6444] }
  };

  // Horarios y precios inventados para la maqueta
  var ROUTES = [
    { id: 'coruna-lugo', from: 'coruna', to: 'lugo', mins: 90, price: 12, img: 'img/coruna.jpg', thumb: 'img/lugo.jpg', times: ['08:30', '12:00', '15:15', '17:30', '20:00'] },
    { id: 'santiago-vigo', from: 'santiago', to: 'vigo', mins: 75, price: 9.5, img: 'img/vigo.jpg', thumb: 'img/vigo.jpg', times: ['07:45', '10:30', '13:00', '16:15', '19:30'] },
    { id: 'ourense-pontevedra', from: 'ourense', to: 'pontevedra', mins: 80, price: 10, img: 'img/ourense.jpg', thumb: 'img/pontevedra.jpg', times: ['08:00', '11:15', '14:30', '18:00'] },
    { id: 'coruna-santiago', from: 'coruna', to: 'santiago', mins: 60, price: 7, img: 'img/santiago.jpg', thumb: 'img/santiago.jpg', times: ['07:00', '09:00', '11:00', '14:00', '17:00', '21:00'] }
  ];

  // Festivales reales. Fechas y precios orientativos: confirmar siempre en la web oficial.
  var EVENTS = [
    {
      id: 'osdc', name: 'O Son do Camiño', date: '17–19 jun 2027', place: 'Monte do Gozo · Santiago',
      desc: 'Tres días de música en el Monte do Gozo, a las puertas de Santiago de Compostela.',
      price: 'Desde 79 €', priceNote: 'abono, orientativo', url: 'https://osondocamino.es/',
      img: 'img/sondocamino.jpg', route: 'coruna-santiago'
    },
    {
      id: 'resu', name: 'Resurrection Fest', date: '30 jun–3 jul 2027', place: 'Viveiro · Lugo',
      desc: 'El gran festival de rock y metal del norte, junto a la ría de Viveiro.',
      price: 'Desde 195 €', priceNote: 'abono 4 días, orientativo', url: 'https://www.resurrectionfest.es/',
      img: 'img/resurrection.jpg', route: 'coruna-lugo'
    },
    {
      id: 'ortigueira', name: 'Festival de Ortigueira', date: 'Julio 2027', place: 'Ortigueira · A Coruña',
      desc: 'Festival Internacional do Mundo Celta: folk frente al mar. Fechas por confirmar.',
      price: 'Entrada gratuita', priceNote: 'conciertos al aire libre', url: 'https://www.festivaldeortigueira.com/',
      img: 'img/ortigueira.jpg', route: 'coruna-lugo'
    },
    {
      id: 'portamerica', name: 'PortAmérica', date: 'Verano 2027', place: 'Caldas de Reis · Pontevedra',
      desc: 'Música y gastronomía en la carballeira de Caldas de Reis. Fechas por confirmar.',
      price: 'Por anunciar', priceNote: 'consulta la web oficial', url: 'https://www.portamerica.es/',
      img: 'img/caldas.jpg', route: 'ourense-pontevedra'
    }
  ];

  var TABS = [
    { id: 'inicio', label: 'Inicio', ico: 'home' },
    { id: 'rutas', label: 'Rutas', ico: 'route' },
    { id: 'billete', label: 'Billete', ico: 'ticket' },
    { id: 'agenda', label: 'Agenda', ico: 'music' },
    { id: 'ayuda', label: 'Ayuda', ico: 'help' }
  ];

  var PHONE = { tel: '+34900000000', show: '900 000 000' }; // número ficticio

  /* ---------- Utilidades ---------- */
  var $ = function (id) { return document.getElementById(id); };
  var view = $('view'), titleEl = $('title'), backBtn = $('backBtn'), brand = $('brand'), tabbar = $('tabbar');

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function eur(n) { return n.toFixed(2).replace('.', ',') + '\u00a0€'; }
  function routeById(id) { return ROUTES.filter(function (r) { return r.id === id; })[0]; }
  function cityN(k) { return CITIES[k].n; }
  function dur(m) { var h = Math.floor(m / 60), r = m % 60; return (h ? h + ' h' : '') + (h && r ? ' ' : '') + (r ? r + ' min' : ''); }
  function addMins(t, m) {
    var p = t.split(':'), tot = (+p[0]) * 60 + (+p[1]) + m;
    var hh = Math.floor(tot / 60) % 24, mm = tot % 60;
    return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }
  function today() {
    try { return new Intl.DateTimeFormat('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date()); }
    catch (e) { return 'Hoy'; }
  }
  function getTicket() { try { return JSON.parse(localStorage.getItem('nexo_ticket')); } catch (e) { return null; } }
  function setTicket(t) { try { t ? localStorage.setItem('nexo_ticket', JSON.stringify(t)) : localStorage.removeItem('nexo_ticket'); } catch (e) {} }

  /* ---------- Pantallas ---------- */
  function eventCard(ev, mini) {
    var cover = ev.img
      ? '<div class="cover"><img src="' + ev.img + '" alt="" loading="lazy"><span class="date">' + ev.date + '</span></div>'
      : '<div class="cover art ' + ev.art + '">' + icon(ev.ico) + '<span class="date">' + ev.date + '</span></div>';
    if (mini) {
      return '<a class="event mini" href="#/agenda">' + cover +
        '<div class="event-body"><h3>' + ev.name + '</h3><div class="meta">' + icon('pin') + ev.place + '</div></div></a>';
    }
    return '<article class="event">' + cover + '<div class="event-body">' +
      '<h3>' + ev.name + '</h3><div class="meta">' + icon('pin') + ev.place + '</div>' +
      '<p class="desc">' + ev.desc + '</p>' +
      '<div class="event-foot"><div class="price">' + ev.price + '<small>' + ev.priceNote + '</small></div></div>' +
      '<div class="event-actions">' +
      '<a class="btn" href="' + ev.url + '" target="_blank" rel="noopener">Web oficial ' + icon('ext') + '</a>' +
      '<a class="btn ghost" href="#/ruta/' + ev.route + '">' + icon('bus') + ' Ir en bus</a>' +
      '</div></div></article>';
  }

  function routeRow(r, i) {
    return '<a class="route" href="#/ruta/' + r.id + '" data-route="' + r.id + '">' +
      '<img class="thumb" src="' + r.thumb + '" alt="" loading="lazy" width="56" height="56">' +
      '<span class="info"><span class="cities">' + cityN(r.from) + icon('arrow') + cityN(r.to) + '</span>' +
      '<span>' + dur(r.mins) + ' · desde ' + eur(r.price) + '</span></span>' +
      '<span class="go">Ver</span></a>';
  }

  var screens = {};

  screens.inicio = function () {
    var t = getTicket();
    var trip = t ? '<div class="section"><a class="trip" href="#/billete"><span class="ico">' + icon('ticket') + '</span>' +
      '<div><strong>' + esc(t.from) + ' → ' + esc(t.to) + '</strong><span>Sale a las ' + t.dep + ' · Toca para ver tu QR</span></div>' + icon('chev') + '</a></div>' : '';
    return {
      title: 'NEXO', flush: true,
      html: '<div class="hello"><h2>Hola, Alejandro</h2><p>¿Qué necesitas hoy?</p></div>' +
        '<a class="hero" href="#/rutas"><img src="img/cies.jpg" alt="Playa de Rodas, en las Illas Cíes">' +
        '<span class="hero-text"><strong>Galicia, a un bus de distancia</strong><span>Consulta rutas y compra tu billete en un minuto</span></span></a>' +
        trip +
        '<div class="section"><div class="services">' +
        service('#/billete', 'ticket', 'Pago bus', 'Billete y QR') +
        service('#/rutas', 'route', 'Rutas', 'Trayectos y horarios') +
        service('#/chat', 'chat', 'Chatbot', 'Dudas rápidas') +
        service('#/ayuda', 'phone', 'Atención', 'Habla con nosotros') +
        '</div></div>' +
        '<div class="section"><div class="section-head"><h2>Festivales cerca de ti</h2><a class="link" href="#/agenda">Ver todos ' + icon('chev') + '</a></div>' +
        '<div class="rail">' + EVENTS.map(function (e) { return eventCard(e, true); }).join('') + '</div></div>' +
        '<div class="section"><div class="section-head"><h2>Rutas populares</h2><a class="link" href="#/rutas">Ver mapa ' + icon('chev') + '</a></div>' +
        '<div class="stack">' + ROUTES.slice(0, 2).map(routeRow).join('') + '</div></div>'
    };
  };
  function service(href, ico, a, b) {
    return '<a class="service" href="' + href + '"><span class="ico">' + icon(ico) + '</span><span><strong>' + a + '</strong><span>' + b + '</span></span></a>';
  }

  screens.rutas = function () {
    return {
      title: 'Rutas por Galicia', flush: true,
      html: '<div class="map" id="map" role="img" aria-label="Mapa de Galicia con las rutas disponibles"></div>' +
        '<div class="section"><h2 class="h-title">Elige tu trayecto</h2><p class="sub">Conexiones sencillas entre ciudades gallegas.</p></div>' +
        '<div class="section stack">' + ROUTES.map(routeRow).join('') + '</div>' +
        '<div class="section"><p class="note">Maqueta: las líneas del mapa son esquemáticas y los horarios, de ejemplo.</p></div>',
      after: initMap
    };
  };

  screens.ruta = function (id) {
    var r = routeById(id);
    if (!r) return screens.rutas();
    return {
      title: cityN(r.from) + ' → ' + cityN(r.to), back: '#/rutas', tab: 'rutas', flush: true,
      html: '<div class="photo-head">' + (r.img ? '<img src="' + r.img + '" alt="">' : '') + '<div class="txt"><h2>' + cityN(r.from) + ' → ' + cityN(r.to) + '</h2><p>Selecciona el horario que mejor te encaje</p></div></div>' +
        '<div class="section"><div class="facts">' +
        '<div class="fact">' + icon('clock') + '<strong>' + dur(r.mins) + '</strong><span>Duración</span></div>' +
        '<div class="fact">' + icon('pin') + '<strong>Directo</strong><span>Sin paradas</span></div>' +
        '<div class="fact">' + icon('seat') + '<strong>Wifi</strong><span>A bordo</span></div></div></div>' +
        '<div class="section"><div class="section-head"><h2>Salidas de hoy</h2></div><div class="stack">' +
        r.times.map(function (t, i) {
          var seats = 6 + ((i * 7 + r.mins) % 23);
          return '<a class="slot" href="#/pago/' + r.id + '/' + i + '"><span class="times"><strong>' + t + icon('arrow') + addMins(t, r.mins) + '</strong>' +
            '<span>Salida · Llegada · ' + seats + ' plazas libres</span></span>' +
            '<span class="cost"><strong>' + eur(r.price) + '</strong><span>por persona</span></span></a>';
        }).join('') + '</div></div>'
    };
  };

  screens.pago = function (id, idx) {
    var r = routeById(id), t = r && r.times[+idx];
    if (!t) return screens.rutas();
    return {
      title: 'Confirmar compra', back: '#/ruta/' + r.id, tab: 'rutas',
      html: '<div class="stack">' +
        '<div class="card rows">' +
        '<div><span>Trayecto</span><strong>' + cityN(r.from) + ' → ' + cityN(r.to) + '</strong></div>' +
        '<div><span>Fecha</span><strong>' + today() + '</strong></div>' +
        '<div><span>Horario</span><strong>' + t + ' → ' + addMins(t, r.mins) + '</strong></div>' +
        '<div class="total"><span>Total</span><strong>' + eur(r.price) + '</strong></div></div>' +
        '<form id="payForm" class="stack" autocomplete="off">' +
        '<label class="field"><span>Nombre del viajero</span><input class="input" id="paxName" value="Alejandro" maxlength="40" required></label>' +
        '<div><div class="field"><span>Forma de pago</span></div>' +
        '<label class="choice"><input type="radio" name="pm" checked><b>Tarjeta ···· 4242</b><small>Demo</small></label>' +
        '<label class="choice"><input type="radio" name="pm"><b>Bizum</b><small>Demo</small></label></div>' +
        '<button class="btn" id="payBtn" type="submit">Pagar ' + eur(r.price) + '</button>' +
        '<p class="small" style="text-align:center">Esto es una maqueta: no se realiza ningún cobro.</p></form></div>',
      after: function () {
        $('payForm').addEventListener('submit', function (e) {
          e.preventDefault();
          var btn = $('payBtn');
          btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Procesando…';
          var code = 'NX-' + Math.random().toString(36).slice(2, 8).toUpperCase();
          var name = ($('paxName').value || 'Viajero').trim().slice(0, 40);
          setTimeout(function () {
            setTicket({ code: code, route: r.id, from: cityN(r.from), to: cityN(r.to), dep: t, arr: addMins(t, r.mins), price: r.price, name: name, date: today(), seat: (2 + Math.floor(Math.random() * 12)) + 'ABCD'.charAt(Math.floor(Math.random() * 4)) });
            location.hash = '#/billete';
          }, 900);
        });
      }
    };
  };

  screens.billete = function () {
    var t = getTicket();
    if (!t) {
      return {
        title: 'Mi billete',
        html: '<div class="empty"><div class="ico">' + icon('ticket') + '</div><h2>Aún no tienes billetes</h2>' +
          '<p>Elige una ruta y un horario; tu billete con QR aparecerá aquí.</p><a class="btn" href="#/rutas">' + icon('route') + ' Buscar una ruta</a></div>'
      };
    }
    return {
      title: 'Mi billete',
      html: '<div class="stack"><div class="ticket"><div class="ticket-top"><span class="when">' + esc(t.date) + '</span>' +
        '<div class="od"><div><strong>' + t.dep + '</strong><span>' + esc(t.from) + '</span></div>' + icon('arrow') +
        '<div><strong>' + t.arr + '</strong><span>' + esc(t.to) + '</span></div></div></div>' +
        '<div class="ticket-cut"><i></i></div>' +
        '<div class="ticket-body"><span class="badge ok">' + icon('check') + ' Billete válido</span>' +
        '<div class="qr" id="qr" role="img" aria-label="Código QR del billete"></div>' +
        '<div class="code">' + esc(t.code) + '</div><p class="small">Muestra el QR al subir al bus</p>' +
        '<div class="ticket-meta"><div><span>Viajero</span><strong>' + esc(t.name) + '</strong></div>' +
        '<div><span>Asiento</span><strong>' + esc(t.seat) + '</strong></div>' +
        '<div><span>Importe</span><strong>' + eur(t.price) + '</strong></div></div></div></div>' +
        '<a class="btn ghost" href="#/ruta/' + t.route + '">' + icon('clock') + ' Ver otros horarios</a>' +
        '<button class="btn plain" id="delTicket" type="button">Borrar billete de prueba</button></div>',
      after: function () {
        try {
          var qr = qrcode(0, 'M');
          qr.addData('NEXO|' + t.code + '|' + t.from + '>' + t.to + '|' + t.dep);
          qr.make();
          $('qr').innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
        } catch (e) { $('qr').textContent = t.code; }
        $('delTicket').addEventListener('click', function () { setTicket(null); render(); });
      }
    };
  };

  screens.agenda = function () {
    return {
      title: 'Festivales y noticias',
      html: '<div class="stack"><div><h2 class="h-title">Se acerca el verano en Galicia</h2>' +
        '<p class="sub">Descubre los festivales y llega a ellos en bus.</p></div>' +
        EVENTS.map(function (e) { return eventCard(e); }).join('') +
        '<p class="note">Fechas y precios orientativos, recogidos de medios en diciembre de 2026. Confírmalos siempre en la web oficial de cada festival. NEXO no vende estas entradas.</p></div>'
    };
  };

  screens.ayuda = function () {
    var faqs = [
      ['¿Dónde veo mi billete?', 'En la pestaña «Billete». Tras la compra aparece ahí con su código QR, también sin conexión.'],
      ['¿Puedo cambiar el horario?', 'Sí, hasta 30 minutos antes de la salida desde «Billete» → «Ver otros horarios».'],
      ['¿Qué equipaje puedo llevar?', 'Una maleta en bodega y un bulto de mano por persona.'],
      ['¿Cómo llego a un festival?', 'En «Agenda», cada festival tiene el botón «Ir en bus» con la ruta más cercana.']
    ];
    return {
      title: 'Atención al viajero',
      html: '<div class="stack"><div><h2 class="h-title">Estamos para ayudarle</h2><p class="sub">Elija cómo prefiere contactar.</p></div>' +
        '<div class="card stack"><div class="help-card"><span class="ico">' + icon('phone') + '</span><div><h3>Atención telefónica</h3><p>Lunes a domingo · 09:00–21:00</p><p>' + PHONE.show + ' (número de ejemplo)</p></div></div>' +
        '<a class="btn" href="tel:' + PHONE.tel + '">' + icon('phone') + ' Llamar ahora</a></div>' +
        '<div class="card stack"><div class="help-card"><span class="ico">' + icon('chat') + '</span><div><h3>Asistente virtual</h3><p>Respuestas al momento sobre billetes, horarios y festivales.</p></div></div>' +
        '<a class="btn ghost" href="#/chat">' + icon('chat') + ' Abrir el chat</a></div>' +
        '<div><div class="section-head"><h2>Preguntas frecuentes</h2></div><div class="faq">' +
        faqs.map(function (f) { return '<details><summary>' + f[0] + icon('chev') + '</summary><p>' + f[1] + '</p></details>'; }).join('') + '</div></div>' +
        '<p class="credits"><strong>Créditos.</strong> Fotos con licencia Creative Commons. Wikimedia Commons: «Praia de Rodas – Illas Cíes», Mário José Martins (CC BY 2.0); «Santiago cathedral 2021», Fernando (CC BY-SA 4.0); «O Son do Camiño 2022», Imxavitooh (CC BY-SA 4.0); «Atardecer en la Ría de Vigo», Irena2705 (CC BY-SA 4.0). Flickr: «Resurrection Fest 2013 – Trivium», resurrection.fest (CC BY-SA 2.0); «Concierto» (Ortigueira), k-naia (CC BY-SA 2.0); «Ponte de Segade (Caldas de Reis)», amaianos (CC BY 2.0); «1755-Torre de Hercules (Coruña)», jl.cernadas (CC BY 2.0); «Muralla Lugo», bidueiro (CC BY-SA 2.0); «Ourense – Puente Romano», JTRK (CC BY-SA 2.0); «Pontevedra-Peregrina tras la copa», juantiagues (CC BY-SA 2.0). Las fotos se han recortado y comprimido. Mapa © colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>. Maqueta de demostración: horarios, precios de bus y teléfono son ficticios.</p></div>'
    };
  };

  /* ---------- Chat ---------- */
  var chatLog = [{ who: 'bot', html: 'Hola 👋 Soy el asistente de NEXO. ¿En qué puedo ayudarte?' }];
  var CHIPS = ['Ver mi billete', 'Horarios a Lugo', 'Festivales', 'Equipaje', 'Hablar con una persona'];

  function botReply(q) {
    var s = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (/billete|qr|reserva|entrada del bus/.test(s)) return getTicket()
      ? 'Tu billete está activo. Puedes verlo con su QR en <a href="#/billete">Mi billete</a>.'
      : 'Aún no tienes ningún billete. Elige un trayecto en <a href="#/rutas">Rutas</a> y aparecerá en «Billete».';
    if (/lugo/.test(s)) return 'A Coruña → Lugo sale hoy a las ' + routeById('coruna-lugo').times.join(', ') + '. <a href="#/ruta/coruna-lugo">Ver horarios</a>';
    if (/vigo/.test(s)) return 'Santiago → Vigo tarda 1 h 15 min aprox. <a href="#/ruta/santiago-vigo">Ver horarios</a>';
    if (/santiago/.test(s)) return 'A Coruña → Santiago tarda 1 h aprox. <a href="#/ruta/coruna-santiago">Ver horarios</a>';
    if (/pontevedra|ourense/.test(s)) return 'Ourense → Pontevedra tarda 1 h 20 min aprox. <a href="#/ruta/ourense-pontevedra">Ver horarios</a>';
    if (/horario|ruta|bus|salida|trayecto/.test(s)) return 'Tienes todas las rutas y horarios en <a href="#/rutas">Rutas por Galicia</a>.';
    if (/festival|concierto|musica|agenda|son do|resurrection|ortigueira/.test(s)) return 'Este verano: O Son do Camiño (17–19 jun), Resurrection Fest (30 jun–3 jul), Ortigueira y PortAmérica. <a href="#/agenda">Ver la agenda</a>';
    if (/precio|cuesta|cuanto|pagar|pago/.test(s)) return 'Los billetes van desde 7,00 €. El precio exacto aparece al elegir el horario, y puedes pagar con tarjeta o Bizum.';
    if (/equipaje|maleta|mochila/.test(s)) return 'Puedes llevar una maleta en bodega y un bulto de mano por persona.';
    if (/persona|humano|llamar|telefono|agente/.test(s)) return 'Claro. Nuestro equipo atiende de 09:00 a 21:00. <a href="#/ayuda">Ir a atención telefónica</a>';
    if (/hola|buenas|ola/.test(s)) return '¡Hola! Puedo ayudarte con billetes, horarios y festivales.';
    if (/gracias/.test(s)) return '¡A ti! Buen viaje 🚌';
    return 'No estoy seguro de haberte entendido. Prueba con «horarios a Lugo», «mi billete» o «festivales».';
  }

  screens.chat = function () {
    return {
      title: 'Asistente', back: '#/ayuda', tab: 'ayuda', raw: true,
      html: '<div class="chat"><div class="msgs" id="msgs" aria-live="polite"></div>' +
        '<div class="chips">' + CHIPS.map(function (c) { return '<button class="chip" type="button">' + c + '</button>'; }).join('') + '</div>' +
        '<form class="composer" id="composer"><input class="input" id="chatIn" placeholder="Escribe tu mensaje…" aria-label="Mensaje" autocomplete="off" maxlength="200">' +
        '<button class="send" type="submit" aria-label="Enviar">' + icon('send') + '</button></form></div>',
      after: function () {
        var box = $('msgs');
        function paint() {
          box.innerHTML = chatLog.map(function (m) { return '<div class="msg ' + m.who + '">' + m.html + '</div>'; }).join('');
          box.scrollTop = box.scrollHeight;
        }
        function ask(q) {
          q = q.trim(); if (!q) return;
          chatLog.push({ who: 'me', html: esc(q) });
          var wait = { who: 'bot', html: '<span class="typing"><i></i><i></i><i></i></span>' };
          chatLog.push(wait); paint();
          setTimeout(function () { wait.html = botReply(q); if ($('msgs')) paint(); }, 700);
        }
        paint();
        $('composer').addEventListener('submit', function (e) { e.preventDefault(); var i = $('chatIn'); ask(i.value); i.value = ''; });
        view.querySelectorAll('.chip').forEach(function (c) { c.addEventListener('click', function () { ask(c.textContent); }); });
      }
    };
  };

  /* ---------- Mapa ---------- */
  var map = null;
  function initMap() {
    if (map) { map.remove(); map = null; }
    if (!window.L || !$('map')) return;
    map = L.map('map', { zoomControl: false, scrollWheelZoom: false, attributionControl: true });
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 12, minZoom: 6, attribution: '© OpenStreetMap' }).addTo(map);
    var pts = [], lines = {};
    ROUTES.forEach(function (r) {
      var a = CITIES[r.from].ll, b = CITIES[r.to].ll;
      lines[r.id] = L.polyline([a, b], { color: '#167EBE', weight: 4, opacity: .85, dashArray: '2 8', lineCap: 'round' }).addTo(map)
        .on('click', function () { location.hash = '#/ruta/' + r.id; });
    });
    Object.keys(CITIES).forEach(function (k) {
      var c = CITIES[k]; pts.push(c.ll);
      L.circleMarker(c.ll, { radius: 7, color: '#fff', weight: 3, fillColor: '#167EBE', fillOpacity: 1 }).addTo(map)
        .bindTooltip(c.n, { permanent: true, direction: 'top', offset: [0, -8], className: 'city-label' });
    });
    map.fitBounds(pts, { padding: [28, 28] });
    setTimeout(function () { if (map) map.invalidateSize(); }, 250);
  }

  /* ---------- Router ---------- */
  function render() {
    var parts = (location.hash.replace(/^#\/?/, '') || 'inicio').split('/');
    var name = screens[parts[0]] ? parts[0] : 'inicio';
    if (name !== 'rutas' && map) { map.remove(); map = null; }
    var s = screens[name].apply(null, parts.slice(1));

    titleEl.textContent = s.title;
    document.title = (s.title === 'NEXO' ? 'Inicio' : s.title) + ' · NEXO';
    backBtn.hidden = !s.back;
    brand.hidden = !!s.back;
    backBtn.onclick = function () { location.hash = s.back; };

    var cur = s.tab || name;
    tabbar.querySelectorAll('.tab').forEach(function (t) {
      if (t.dataset.tab === cur) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
    });

    view.style.overflowY = s.raw ? 'hidden' : '';
    view.innerHTML = s.raw ? s.html : '<div class="screen' + (s.flush ? ' flush' : '') + '">' + s.html + '</div>';
    view.scrollTop = 0;
    if (s.after) s.after();
  }

  brand.innerHTML = LOGO;
  backBtn.innerHTML = icon('back');
  tabbar.innerHTML = TABS.map(function (t) {
    return '<a class="tab" href="#/' + t.id + '" data-tab="' + t.id + '">' + icon(t.ico) + '<span>' + t.label + '</span></a>';
  }).join('');

  window.addEventListener('hashchange', render);
  render();
})();
