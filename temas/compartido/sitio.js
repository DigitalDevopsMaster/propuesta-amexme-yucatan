/* ============================================================
   COMPORTAMIENTO COMPARTIDO DE LAS MAQUETAS · AMEXME Yucatán
   - Íconos, modos de visualización, tamaño de texto
   - Selector de plan (1 Presencia · 2 Comunidad · 3 Gestión)
   - Datos y cifras calculadas desde la fuente única
   - Directorio: búsqueda por texto y giro, ficha por socia
   - Eventos, consejo, videos y registro de pendientes
   ============================================================ */
(function () {
  "use strict";
  var D = window.DATOS, S = window.SOCIAS || [], G = window.GIROS || [];
  var RAIZ = document.body.getAttribute("data-raiz") || "../";
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var guardar = function (k, v) { try { localStorage.setItem("ax." + k, v); } catch (e) {} };
  var esc = function (t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var norm = function (t) { return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };

  /* ---------- Íconos ---------- */
  var I = {
    buscar: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    usuaria: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    calendario: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4m8-4v4"/>',
    documento: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6m-6 4h6"/>',
    candado: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    grafica: '<path d="M4 20V10m6 10V4m6 16v-7m4 7H2"/>',
    whatsapp: '<path d="M3 21l1.6-4.7A9 9 0 1 1 8 19.6z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2.2-1-1 1a4.5 4.5 0 0 1-2.7-2.7l1-1-1-2.2z"/>',
    telefono: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    correo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18"/>',
    facebook: '<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    pin: '<path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    flecha: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    red: '<circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="m10.5 7-4 8.5m7-8.5 4 8.5M7.5 18h9"/>',
    maletin: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 13h18"/>',
    escudo: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    estrella: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    video: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    pago: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/>',
    campana: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
    etiqueta: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',
    sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    luna: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5z"/>',
    contraste: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>',
    alimentos: '<path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18m9-18c-2 2-2.5 5-2.5 8h3V21"/>',
    eventos: '<path d="M5 21 9 5l10 10z"/><path d="M14 4l1-2m3 6 2-1m-4-1 3-3"/>',
    salud: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/><path d="M9 11h6m-3-3v6"/>',
    profesional: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 13h18"/>',
    moda: '<path d="M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3a4 4 0 0 1-8 0z"/>',
    inmobiliario: '<path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6"/>',
    industria: '<path d="M3 21V10l6 4V10l6 4V5h6v16z"/>',
    comercio: '<path d="M3 9h18l-1.5-5h-15zM5 9v11h14V9M9 20v-6h6v6"/>'
  };
  var sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">';
  Object.keys(I).forEach(function (k) { sprite += '<symbol id="i-' + k + '" viewBox="0 0 24 24">' + I[k] + "</symbol>"; });
  document.body.insertAdjacentHTML("afterbegin", sprite + "</svg>");
  var ico = function (n) { return '<svg class="icono" aria-hidden="true"><use href="#i-' + n + '"/></svg>'; };

  if (document.body.dataset.tema) guardar("tema", document.body.dataset.tema);

  /* ---------- Aviso ---------- */
  var aviso = document.createElement("div");
  aviso.className = "aviso"; aviso.setAttribute("role", "status"); aviso.setAttribute("aria-live", "polite"); aviso.hidden = true;
  document.body.appendChild(aviso);
  var tA; function avisar(m) { aviso.textContent = m; aviso.hidden = false; clearTimeout(tA); tA = setTimeout(function () { aviso.hidden = true; }, 4200); }

  /* ---------- Modos, texto y plan ---------- */
  var raiz = document.documentElement;
  function marcar(a, v) { $$('[data-accion="' + a + '"]').forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.valor === v)); }); }
  function ponerPlan(p) {
    raiz.dataset.plan = p; guardar("plan", p); marcar("plan", p);
    $$("[data-plan-descripcion]").forEach(function (el) { el.textContent = D.planes[p].resumen; });
  }
  marcar("modo", raiz.dataset.modo || "claro");
  marcar("texto", raiz.dataset.texto || "normal");
  marcar("idioma", "es");
  ponerPlan(raiz.dataset.plan || "3");
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-accion]"); if (!b) return;
    var a = b.dataset.accion, v = b.dataset.valor;
    if (a === "modo") { raiz.dataset.modo = v; guardar("modo", v); marcar("modo", v); avisar(v === "contraste" ? "Alto contraste activado" : v === "oscuro" ? "Modo oscuro activado" : "Modo claro activado"); }
    if (a === "texto") { raiz.dataset.texto = v; guardar("texto", v); marcar("texto", v); }
    if (a === "plan") { ponerPlan(v); avisar("Mostrando " + D.planes[v].nombre); }
    if (a === "idioma" && v !== "es") { e.preventDefault(); avisar("La versión en inglés se activa en el sitio final."); }
    if (a === "pendientes") { abrirPendientes(); }
    if (a === "contacto-socia") { e.preventDefault(); avisar("En el sitio final abre el " + v + " de la socia y suma el contacto a su reporte mensual."); }
    if (a === "demo") { e.preventDefault(); avisar(b.dataset.mensaje || "Función disponible en el sitio final."); }
  });

  /* ---------- Datos simples ---------- */
  function obtener(r) { return r.split(".").reduce(function (o, k) { return o ? o[k] : undefined; }, D); }
  var chip = function (t) { return '<span class="pendiente">' + esc(t) + "</span>"; };
  $$("[data-dato]").forEach(function (el) {
    var d = obtener(el.dataset.dato); if (d == null) return;
    var v = typeof d === "object" ? d.valor : d;
    el.innerHTML = v == null ? chip(d.etiqueta || "Dato pendiente") : esc(v);
  });
  $$("[data-dato-enlace]").forEach(function (el) {
    var d = obtener(el.dataset.datoEnlace); if (!d) return;
    if (d.enlace || d.valor) el.href = d.enlace || d.valor; else { el.href = "#"; el.dataset.accion = "demo"; el.dataset.mensaje = "Pendiente: " + d.etiqueta; }
  });
  $$("[data-lista]").forEach(function (el) {
    el.innerHTML = (obtener(el.dataset.lista) || []).map(function (t) { return "<li>" + ico("check") + "<span>" + esc(t) + "</span></li>"; }).join("");
  });

  /* ---------- Cifras calculadas ---------- */
  var hoy = new Date().toISOString().slice(0, 10);
  var anio = new Date().getFullYear();
  var cifras = {
    socias: S.length,
    empresas: S.filter(function (s) { return s.empresa; }).length,
    giros: G.filter(function (g) { return S.some(function (s) { return s.giro === g.id; }); }).length,
    eventos: D.eventos.length,
    proximos: D.eventos.filter(function (e) { return e.fecha >= hoy; }).length,
    anios: anio - D.organizacion.fundacionNacional
  };
  $$("[data-cifra]").forEach(function (el) { el.textContent = cifras[el.dataset.cifra]; });

  /* ---------- Tarjetas y fichas ---------- */
  var giroNombre = function (id) { var g = G.filter(function (x) { return x.id === id; })[0]; return g ? g.nombre : ""; };
  var logo = function (s) { return RAIZ + "assets/socias/" + s.logo + ".webp"; };
  var enlaceFicha = document.body.getAttribute("data-ficha") || "directorio.html";
  function tarjeta(s) {
    return '<li><a class="tarjeta-socia" href="' + enlaceFicha + "?socia=" + s.id + '">' +
      '<div class="tarjeta-socia__cabeza"><img class="tarjeta-socia__logo" src="' + logo(s) + '" alt="" width="64" height="64" loading="lazy">' +
      '<div><div class="tarjeta-socia__empresa">' + esc(s.empresa) + '</div><div class="tarjeta-socia__nombre">' + esc(s.nombre) + "</div></div></div>" +
      '<span class="tarjeta-socia__giro">' + esc(giroNombre(s.giro)) + "</span>" +
      '<p class="tarjeta-socia__desc">' + (s.descripcion ? esc(s.descripcion) : chip(s.pendiente || "Descripción pendiente")) + "</p>" +
      (s.servicios.length ? '<ul class="etiquetas">' + s.servicios.slice(0, 3).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
      "</a></li>";
  }
  $$("[data-destacadas]").forEach(function (el) {
    var n = +el.dataset.destacadas, orden = [6, 15, 16, 22, 1, 20, 9, 13];
    el.innerHTML = orden.slice(0, n).map(function (i) { return S[i]; }).filter(Boolean).map(tarjeta).join("");
  });
  $$("[data-giros-lista]").forEach(function (el) {
    el.innerHTML = G.map(function (g) {
      var n = S.filter(function (s) { return s.giro === g.id; }).length;
      return '<li><a class="giro" href="directorio.html?giro=' + g.id + '">' + ico(g.id) + "<b>" + esc(g.nombre) + "</b><span>" + n + (n === 1 ? " empresa" : " empresas") + "</span></a></li>";
    }).join("");
  });

  /* ---------- Directorio ---------- */
  var dir = document.getElementById("directorio");
  if (dir) {
    var qs = new URLSearchParams(location.search);
    var fichaId = qs.get("socia");
    var cajaLista = document.getElementById("vista-lista"), cajaFicha = document.getElementById("vista-ficha");
    if (fichaId) {
      var s = S.filter(function (x) { return x.id === fichaId; })[0];
      cajaLista.hidden = true; cajaFicha.hidden = false;
      document.title = (s ? s.empresa + " · " : "") + "Directorio AMEXME Yucatán (maqueta)";
      cajaFicha.innerHTML = !s ? '<p class="sin-resultados">No encontramos esa socia.</p>' :
        '<nav aria-label="Ruta"><ol class="migas"><li><a href="index.html">Inicio</a></li><li><a href="directorio.html">Directorio</a></li><li><a href="directorio.html?giro=' + s.giro + '">' + esc(giroNombre(s.giro)) + "</a></li><li aria-current=\"page\">" + esc(s.empresa) + "</li></ol></nav>" +
        '<article class="ficha"><div class="ficha__lado"><img class="ficha__logo" src="' + logo(s) + '" alt="Logotipo de ' + esc(s.empresa) + '">' +
        '<div class="ficha__contacto">' +
        '<a class="boton boton--cta" href="#" data-accion="contacto-socia" data-valor="WhatsApp">' + ico("whatsapp") + "Escribir por WhatsApp</a>" +
        '<a class="boton boton--secundario" href="#" data-accion="contacto-socia" data-valor="teléfono">' + ico("telefono") + "Llamar</a>" +
        '<a class="boton boton--secundario" href="#" data-accion="contacto-socia" data-valor="correo">' + ico("correo") + "Enviar correo</a>" +
        '<a class="boton boton--secundario" href="#" data-accion="contacto-socia" data-valor="sitio web">' + ico("web") + "Sitio web</a></div></div>" +
        '<div class="ficha__principal"><span class="tarjeta-socia__giro">' + esc(giroNombre(s.giro)) + "</span><h1>" + esc(s.empresa) + "</h1>" +
        "<p><strong>" + esc(s.nombre) + "</strong> · " + esc(s.puesto) + "</p>" +
        "<p>" + (s.descripcion ? esc(s.descripcion) : chip(s.pendiente || "Descripción pendiente")) + "</p>" +
        (s.servicios.length ? "<h2>Productos y servicios</h2><ul class=\"etiquetas\">" + s.servicios.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
        '<p class="ficha__url">URL propia para Google: amexmeyucatan.org/directorio/' + s.id + "</p>" +
        '<div class="ficha__reporte" data-plan-min="2"><span class="etiqueta-plan">Plan 2</span> Esta socia ve en su área privada cuántas personas abrieron su ficha y cuántas la contactaron.</div>' +
        "</div></article>";
    } else {
      var entrada = document.getElementById("buscar-socia"), chips = document.getElementById("filtro-giros"), lista = document.getElementById("resultados"), conteo = document.getElementById("conteo");
      var giro = qs.get("giro") || "", q = qs.get("q") || "";
      entrada.value = q;
      chips.innerHTML = '<li><button type="button" class="chip" data-giro="">Todos <span>' + S.length + "</span></button></li>" + G.map(function (g) {
        return '<li><button type="button" class="chip" data-giro="' + g.id + '">' + esc(g.nombre) + " <span>" + S.filter(function (s) { return s.giro === g.id; }).length + "</span></button></li>";
      }).join("");
      var pintar = function () {
        var t = norm(entrada.value);
        var r = S.filter(function (s) {
          if (giro && s.giro !== giro) return false;
          if (!t) return true;
          return norm([s.nombre, s.empresa, s.descripcion, s.servicios.join(" "), giroNombre(s.giro)].join(" ")).indexOf(t) >= 0;
        });
        $$(".chip", chips).forEach(function (c) { c.setAttribute("aria-pressed", String(c.dataset.giro === giro)); });
        lista.innerHTML = r.map(tarjeta).join("") || '<li class="sin-resultados">Sin resultados para esa búsqueda. Prueba con otro servicio o quita el filtro de giro.</li>';
        conteo.textContent = r.length + (r.length === 1 ? " empresa encontrada" : " empresas encontradas");
        var u = new URL(location.href); u.searchParams.set("q", entrada.value); if (giro) u.searchParams.set("giro", giro); else u.searchParams.delete("giro");
        if (!entrada.value) u.searchParams.delete("q");
        history.replaceState(null, "", u);
      };
      entrada.addEventListener("input", pintar);
      chips.addEventListener("click", function (e) { var c = e.target.closest("[data-giro]"); if (!c) return; giro = c.dataset.giro; pintar(); });
      pintar();
    }
  }

  /* ---------- Eventos ---------- */
  var MES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
  $$("[data-eventos]").forEach(function (el) {
    var n = +el.dataset.eventos;
    var ev = D.eventos.filter(function (e) { return e.fecha >= hoy; }).sort(function (a, b) { return a.fecha < b.fecha ? -1 : 1; }).slice(0, n);
    el.innerHTML = ev.map(function (e) {
      var f = e.fecha.split("-");
      return '<li class="evento"><div class="evento__fecha"><b>' + (+f[2]) + "</b><span>" + MES[+f[1] - 1] + "</span></div>" +
        '<div class="evento__info"><h3>' + esc(e.titulo) + '</h3><p class="evento__meta">' + esc(e.tipo) + " · " + esc(e.lugar) + " · " + (e.costo == null ? "Costo por confirmar" : "$" + e.costo) + "</p>" +
        (e.ejemplo ? '<span class="pendiente">Evento de ejemplo</span>' : "") + "</div>" +
        '<a class="boton boton--secundario" href="#" data-accion="demo" data-mensaje="En el Plan 3 la socia se registra, paga si el evento tiene costo y recibe recordatorio por WhatsApp.">Registrarme</a></li>';
    }).join("") || '<li class="sin-resultados">Sin eventos próximos.</li>';
  });

  /* ---------- Consejo y videos ---------- */
  $$("[data-consejo]").forEach(function (el) {
    el.innerHTML = D.consejo.integrantes.map(function (c) {
      return '<li class="consejera"><img src="' + RAIZ + "assets/fotos/" + c.foto + '.webp" alt="' + esc(c.nombre) + '" width="288" height="432" loading="lazy"><b>' + esc(c.nombre) + "</b><span>" + esc(c.cargo) + "</span></li>";
    }).join("");
  });
  $$("[data-videos]").forEach(function (el) {
    el.innerHTML = D.videos.slice(0, +el.dataset.videos).map(function (v) {
      return '<li><a class="video" href="https://www.youtube.com/watch?v=' + v.id + '" target="_blank" rel="noopener"><img src="https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg" alt="" width="480" height="360" loading="lazy"><span>' + ico("video") + esc(v.titulo) + "</span></a></li>";
    }).join("");
  });

  /* ---------- Buscador rápido del inicio ---------- */
  $$("form[data-buscador-rapido]").forEach(function (f) {
    f.addEventListener("submit", function (e) { e.preventDefault(); location.href = "directorio.html?q=" + encodeURIComponent(f.querySelector("input").value); });
  });

  /* ---------- Pendientes ---------- */
  function listaPendientes() {
    var l = [];
    (function visitar(o, ruta) {
      if (!o || typeof o !== "object") return;
      if (o.pendiente === true) l.push({ t: "Dato", e: o.etiqueta || ruta });
      else if (o.porConfirmar) l.push({ t: "Confirmar", e: o.etiqueta || ruta });
      Object.keys(o).forEach(function (k) { if (k !== "pendientesExtra") visitar(o[k], ruta + "." + k); });
    })(D, "");
    S.filter(function (s) { return s.pendiente; }).forEach(function (s) { l.push({ t: "Dato", e: s.pendiente + " · " + s.empresa }); });
    if (D.eventos.some(function (e) { return e.ejemplo; })) l.push({ t: "Dato", e: "Eventos reales (hoy hay " + D.eventos.filter(function (e) { return e.ejemplo; }).length + " de ejemplo)" });
    D.pendientesExtra.forEach(function (p) { l.push({ t: p.responsable, e: p.etiqueta }); });
    return l;
  }
  var panel = document.createElement("div");
  panel.className = "panel-pendientes"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "titulo-pend");
  document.body.appendChild(panel);
  function abrirPendientes() {
    var l = listaPendientes();
    panel.innerHTML = '<div class="panel-pendientes__caja"><h2 id="titulo-pend">Pendientes por reemplazar</h2><p>Datos provisionales de esta maqueta. El sitio final no se publica mientras quede alguno.</p><ul>' +
      l.map(function (p) { return "<li><span>" + esc(p.t) + "</span><span>" + esc(p.e) + "</span></li>"; }).join("") +
      '</ul><button type="button" class="boton boton--cta" data-cerrar>Cerrar</button></div>';
    panel.hidden = false; panel.querySelector("[data-cerrar]").focus();
  }
  panel.addEventListener("click", function (e) { if (e.target === panel || e.target.closest("[data-cerrar]")) panel.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") panel.hidden = true; });
  $$("[data-conteo-pendientes]").forEach(function (el) { el.textContent = listaPendientes().length; });
  $$("[data-anio]").forEach(function (el) { el.textContent = anio; });
})();
