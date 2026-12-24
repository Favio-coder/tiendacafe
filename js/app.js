/* =====================================================================
   Kafi Experience — aplicación (rutas, vistas y estado).
   Los contenidos viven en js/config.js y js/data/*.js.
   ===================================================================== */
(function () {
  "use strict";

  const C = window.KAFI_CONFIG;
  const D = window.KAFI_DATA;
  const I = window.KAFI_ILLO;
  const app = document.getElementById("app");
  const sheet = document.getElementById("sheet");
  const toastEl = document.getElementById("toast");

  /* ---------- Utilidades ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (v) =>
    String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = I.icon;
  const num = new Intl.NumberFormat("es-PE", { maximumFractionDigits: 1 });
  const fecha = new Intl.DateTimeFormat("es-PE", { day: "numeric", month: "short", year: "numeric" });
  const P = D.presentacion;
  const precio = () => P.moneda + " " + P.precio;
  const totalCafes = D.cafes.length;

  const cafeById = (id) => D.cafes.find((c) => c.id === id);
  const cafeIndex = (id) => D.cafes.findIndex((c) => c.id === id);
  const metodoById = (id) => D.metodos.find((m) => m.id === id);
  const regionById = (id) => D.regiones.find((r) => r.id === id);
  const procesoDe = (c) => D.procesos[c.proceso] || { nombre: c.proceso, descripcion: "" };
  const molienda = (metodoId) => C.moliendaPorMetodo[metodoId] || { nombre: "", detalle: "" };
  const accentStyle = (c) => 'style="--accent:' + esc(c.color) + ";--accent-soft:" + esc(c.colorSuave) + '"';
  const listaY = (arr) =>
    arr.length <= 1 ? arr.join("") : arr.slice(0, -1).join(", ") + " y " + arr[arr.length - 1];

  function fill(tpl, vars) {
    return String(tpl).replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ""));
  }

  /* ---------- WhatsApp ---------- */
  function waLink(text) {
    const n = String(C.whatsappNumero || "").replace(/\D/g, "");
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(text);
  }
  function formatoTexto(tipo, metodoId) {
    if (tipo === "grano") return "en grano";
    const m = metodoById(metodoId);
    if (!m) return "molido";
    return "molido para " + m.enFrase + " (molienda " + molienda(m.id).nombre.toLowerCase() + ")";
  }
  function mensajePedido(cafe, formato) {
    return fill(C.whatsappPlantillas.pedido, {
      marca: C.marca, cafe: cafe.nombre, peso: P.peso, precio: precio(), formato: formato
    });
  }
  function waButton(href, label, extraClass) {
    return (
      '<a class="btn btn--wa ' + (extraClass || "") + '" href="' + esc(href) + '" target="_blank" rel="noopener" data-wa>' +
      icon("chat") + "<span>" + esc(label) + "</span></a>"
    );
  }

  /* ---------- Almacenamiento del pasaporte ---------- */
  const Store = (function () {
    let ok = true;
    let memory = { registros: {} };
    try {
      const k = "__kafi_test__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
    } catch (e) {
      ok = false;
    }
    function load() {
      let data = memory;
      if (ok) {
        try {
          const raw = localStorage.getItem(C.storageKey);
          data = raw ? JSON.parse(raw) : { registros: {} };
        } catch (e) {
          data = { registros: {} };
        }
      }
      const registros = {};
      const src = (data && data.registros) || {};
      D.cafes.forEach((c) => {
        const r = src[c.id];
        if (r && typeof r === "object") {
          registros[c.id] = {
            calificacion: Number.isInteger(r.calificacion) && r.calificacion >= 1 && r.calificacion <= 5 ? r.calificacion : null,
            favorito: !!r.favorito,
            nota: typeof r.nota === "string" ? r.nota.slice(0, 200) : "",
            fecha: typeof r.fecha === "string" ? r.fecha : new Date().toISOString()
          };
        }
      });
      return { registros: registros };
    }
    function save(data) {
      memory = data;
      if (ok) {
        try {
          localStorage.setItem(C.storageKey, JSON.stringify(data));
        } catch (e) { /* almacenamiento lleno o bloqueado */ }
      }
    }
    return { ok: ok, load: load, save: save };
  })();

  function setRegistro(id, rec) {
    const d = Store.load();
    if (rec) d.registros[id] = rec;
    else delete d.registros[id];
    Store.save(d);
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2600);
  }

  /* ---------- Compartir enlace (para QR o mensajes) ---------- */
  function urlDe(hash) {
    return location.href.split("#")[0].split("?")[0] + hash;
  }
  async function compartir(url, titulo) {
    if (navigator.share) {
      try {
        await navigator.share({ title: titulo, url: url });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast("Enlace copiado");
    } catch (e) {
      window.prompt("Copia este enlace:", url);
    }
  }

  /* =====================================================================
     NAVEGACIÓN
     ===================================================================== */
  const TOP_NAV = [
    { key: "inicio", href: "#/", label: "Inicio" },
    { key: "encuentra", href: "#/encuentra", label: "Encuentra tu café" },
    { key: "catalogo", href: "#/catalogo", label: "Catálogo" },
    { key: "origen", href: "#/origen", label: "Origen" },
    { key: "guias", href: "#/guias", label: "Guías" },
    { key: "calculadora", href: "#/calculadora", label: "Calculadora" },
    { key: "pasaporte", href: "#/pasaporte", label: "Pasaporte" }
  ];
  const BOTTOM_NAV = [
    { key: "inicio", href: "#/", label: "Inicio", icon: "home", match: ["inicio"] },
    { key: "encuentra", href: "#/encuentra", label: "Encuentra", icon: "compass", match: ["encuentra"] },
    { key: "catalogo", href: "#/catalogo", label: "Catálogo", icon: "grid", match: ["catalogo", "origen"] },
    { key: "preparar", href: "#/guias", label: "Preparar", icon: "cup", match: ["guias", "calculadora"] },
    { key: "pasaporte", href: "#/pasaporte", label: "Pasaporte", icon: "passport", match: ["pasaporte"] }
  ];

  function buildNav() {
    $(".topnav").innerHTML = TOP_NAV.map(
      (n) => '<a href="' + n.href + '" data-key="' + n.key + '">' + esc(n.label) + "</a>"
    ).join("");
    $(".bottomnav").innerHTML = BOTTOM_NAV.map(
      (n) =>
        '<a href="' + n.href + '" data-match="' + n.match.join(" ") + '">' + icon(n.icon) +
        "<span>" + esc(n.label) + "</span></a>"
    ).join("");
  }
  function updateNav(section) {
    $$(".topnav a").forEach((a) => {
      if (a.dataset.key === section) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    $$(".bottomnav a").forEach((a) => {
      if (a.dataset.match.split(" ").indexOf(section) >= 0) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }

  /* Pestañas secundarias que agrupan módulos relacionados */
  function subtabs(items, active, label) {
    return (
      '<nav class="subtabs" aria-label="' + esc(label) + '">' +
      items.map((t) =>
        '<a href="' + t.href + '"' + (t.key === active ? ' aria-current="page"' : "") + ">" + esc(t.label) + "</a>"
      ).join("") + "</nav>"
    );
  }
  const tabsCatalogo = (a) =>
    subtabs([{ key: "catalogo", href: "#/catalogo", label: "Variedades" }, { key: "origen", href: "#/origen", label: "Origen" }], a, "Catálogo y origen");
  const tabsPreparar = (a) =>
    subtabs([{ key: "guias", href: "#/guias", label: "Guías" }, { key: "calculadora", href: "#/calculadora", label: "Calculadora" }], a, "Preparación");

  /* =====================================================================
     ROUTER
     ===================================================================== */
  const ROUTES = [
    [/^\/$/, viewInicio],
    [/^\/encuentra$/, viewEncuentra],
    [/^\/catalogo$/, viewCatalogo],
    [/^\/cafe\/([\w-]+)$/, viewCafe],
    [/^\/origen$/, viewOrigen],
    [/^\/guias$/, viewGuias],
    [/^\/guias\/([\w-]+)$/, viewGuia],
    [/^\/calculadora$/, viewCalculadora],
    [/^\/pasaporte$/, viewPasaporte]
  ];
  let cleanups = [];
  let firstRender = true;

  function currentPath() {
    let h = decodeURIComponent(location.hash.replace(/^#/, ""));
    if (!h.startsWith("/")) h = "/" + h;
    h = h.replace(/\/+$/, "");
    return h || "/";
  }

  function render() {
    cleanups.forEach((fn) => fn());
    cleanups = [];
    const path = currentPath();
    let view = null;
    for (const [re, fn] of ROUTES) {
      const m = path.match(re);
      if (m) {
        view = fn.apply(null, m.slice(1));
        break;
      }
    }
    if (!view) view = viewNoEncontrado();
    app.innerHTML = '<div class="view">' + view.html + "</div>";
    document.title = view.title ? view.title + " · Kafi Experience" : "Kafi Experience · Kafi Wasi";
    updateNav(view.section);
    if (view.mount) view.mount(app);
    if (!firstRender) {
      window.scrollTo(0, 0);
      const h1 = $("h1", app);
      if (h1) {
        h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: true });
      }
    }
    firstRender = false;
  }

  /* =====================================================================
     1. INICIO
     ===================================================================== */
  function viewInicio() {
    const n = Object.keys(Store.load().registros).length;
    const modulos = [
      { href: "#/encuentra", icon: "compass", t: "Encuentra tu café", d: "Tres preguntas y te sugerimos una variedad." },
      { href: "#/catalogo", icon: "grid", t: "Catálogo", d: "Las " + totalCafes + " variedades, lado a lado." },
      { href: "#/origen", icon: "pin", t: "Origen", d: "Regiones, productores y procesos." },
      { href: "#/guias", icon: "book", t: "Guías", d: "Italiana, prensa, V60 y espresso." },
      { href: "#/calculadora", icon: "calc", t: "Calculadora", d: "Gramos de café según tu agua." },
      {
        href: "#/pasaporte", icon: "passport", t: "Mi pasaporte",
        d: n ? n + " de " + totalCafes + " variedades probadas." : "Registra y califica lo que pruebas."
      }
    ];
    return {
      section: "inicio",
      title: "",
      html:
        '<section class="hero container">' +
        '<div class="hero__text">' +
        '<p class="eyebrow">Café de especialidad · Arequipa</p>' +
        "<h1>Descubre tu café ideal</h1>" +
        '<p class="lead">Elige una variedad, conoce de dónde viene, prepárala en casa y guarda tus favoritos.</p>' +
        '<div class="btn-row">' +
        '<a class="btn btn--primary" href="#/encuentra">' + icon("compass") + "<span>Empezar</span></a>" +
        '<a class="btn btn--ghost" href="#/catalogo">Ver catálogo</a>' +
        "</div></div>" +
        '<div class="hero__art">' + I.hero() + "</div>" +
        "</section>" +
        '<section class="container" aria-labelledby="mod-title">' +
        '<h2 id="mod-title" class="section-title">¿Qué quieres hacer?</h2>' +
        '<ul class="module-grid">' +
        modulos.map((m) =>
          '<li><a class="module-card" href="' + m.href + '">' +
          '<span class="module-card__icon">' + icon(m.icon) + "</span>" +
          '<span class="module-card__text"><strong>' + esc(m.t) + "</strong><span>" + esc(m.d) + "</span></span>" +
          icon("right", "icon module-card__arrow") + "</a></li>"
        ).join("") +
        "</ul></section>" +
        '<section class="container">' +
        '<div class="info-strip">' + icon("bean") +
        "<p><strong>" + totalCafes + " variedades peruanas.</strong> Bolsa de " + esc(P.peso) + " a " + esc(precio()) +
        ", en grano o molido.</p></div></section>"
    };
  }

  /* =====================================================================
     2. ENCUENTRA TU CAFÉ IDEAL
     ===================================================================== */
  const quiz = { paso: 1, sabores: [], metodo: null, experiencia: null };

  function recomendar(q) {
    const R = D.reglas;
    const ids = [];
    q.sabores.forEach((s) => {
      const regla = R.sabores.find((x) => x.id === s);
      if (regla && cafeById(regla.cafe) && ids.indexOf(regla.cafe) < 0) ids.push(regla.cafe);
    });
    const prioridad = R.prioridadPorExperiencia[q.experiencia] || D.cafes.map((c) => c.id);
    const pos = (id) => (prioridad.indexOf(id) < 0 ? 999 : prioridad.indexOf(id));
    const ordenados = ids.slice().sort((a, b) => pos(a) - pos(b) || cafeIndex(a) - cafeIndex(b));
    const principal = ordenados[0];
    const saborDe = (cafeId) => R.sabores.filter((s) => s.cafe === cafeId && q.sabores.indexOf(s.id) >= 0).map((s) => s.nombre.toLowerCase());
    let alternativa = null, motivoAlt = "";
    if (ordenados.length > 1) {
      alternativa = ordenados[1];
      motivoAlt = "coincide con «" + listaY(saborDe(alternativa)) + "», otro de los sabores que elegiste.";
    } else if (R.alternativas[principal] && cafeById(R.alternativas[principal].cafe)) {
      alternativa = R.alternativas[principal].cafe;
      motivoAlt = R.alternativas[principal].motivo;
    }
    return {
      principal: principal,
      alternativa: alternativa,
      motivoAlt: motivoAlt,
      desempate: ordenados.length > 1,
      saboresPrincipal: saborDe(principal)
    };
  }

  function viewEncuentra() {
    return {
      section: "encuentra",
      title: "Encuentra tu café",
      html: '<div class="container container--narrow" id="quiz"></div>',
      mount: function (root) {
        const box = $("#quiz", root);
        drawQuiz(box, false);
      }
    };
  }

  function option(type, name, value, checked, title, desc, extra) {
    return (
      '<label class="option' + (checked ? " is-checked" : "") + '">' +
      '<input type="' + type + '" name="' + name + '" value="' + esc(value) + '"' + (checked ? " checked" : "") + ">" +
      (extra || "") +
      '<span class="option__body"><span class="option__title">' + esc(title) + "</span>" +
      (desc ? '<span class="option__desc">' + esc(desc) + "</span>" : "") + "</span>" +
      '<span class="option__check">' + icon("check") + "</span></label>"
    );
  }

  function drawQuiz(box, focus) {
    const R = D.reglas;
    let html = "";
    if (quiz.paso <= 3) {
      const pasos = ["Sabores", "Método", "Experiencia"];
      html +=
        '<header class="page-head">' +
        '<p class="eyebrow">Paso ' + quiz.paso + " de 3 · " + pasos[quiz.paso - 1] + "</p>" +
        '<div class="steps" aria-hidden="true">' +
        [1, 2, 3].map((i) => '<span class="' + (i <= quiz.paso ? "is-on" : "") + '"></span>').join("") +
        "</div>";
      if (quiz.paso === 1) {
        html +=
          "<h1>¿Qué sabores disfrutas?</h1><p class=\"lead\">Puedes elegir más de uno.</p></header>" +
          '<form class="quiz-form" novalidate><fieldset><legend class="sr-only">Sabores que disfrutas</legend><div class="option-list">' +
          R.sabores.map((s) => option("checkbox", "sabor", s.id, quiz.sabores.indexOf(s.id) >= 0, s.nombre, s.descripcion)).join("") +
          "</div></fieldset>";
      } else if (quiz.paso === 2) {
        html +=
          "<h1>¿Cómo preparas tu café?</h1><p class=\"lead\">Así te sugerimos la molienda.</p></header>" +
          '<form class="quiz-form" novalidate><fieldset><legend class="sr-only">Método de preparación</legend><div class="option-list option-list--grid">' +
          D.metodos.map((m) =>
            option("radio", "metodo", m.id, quiz.metodo === m.id, m.nombre, "Molienda " + molienda(m.id).nombre.toLowerCase(),
              '<span class="option__icon">' + I.method(m.icono) + "</span>")
          ).join("") +
          "</div></fieldset>";
      } else {
        html +=
          "<h1>¿Cuál es tu experiencia?</h1><p class=\"lead\">Nos ayuda a ordenar la recomendación.</p></header>" +
          '<form class="quiz-form" novalidate><fieldset><legend class="sr-only">Nivel de experiencia</legend><div class="option-list">' +
          R.experiencias.map((e) => option("radio", "experiencia", e.id, quiz.experiencia === e.id, e.nombre, e.descripcion)).join("") +
          "</div></fieldset>";
      }
      const valido = quiz.paso === 1 ? quiz.sabores.length > 0 : quiz.paso === 2 ? !!quiz.metodo : !!quiz.experiencia;
      html +=
        '<p class="hint" id="quiz-hint"' + (valido ? " hidden" : "") + ">Elige una opción para continuar.</p>" +
        '<div class="quiz-actions">' +
        (quiz.paso > 1 ? '<button type="button" class="btn btn--ghost" data-back>' + icon("left") + "<span>Atrás</span></button>" : "<span></span>") +
        '<button type="submit" class="btn btn--primary" aria-describedby="quiz-hint"' + (valido ? "" : " disabled") + ">" +
        "<span>" + (quiz.paso === 3 ? "Ver mi café" : "Siguiente") + "</span>" + icon("right") + "</button>" +
        "</div></form>";
    } else {
      html += resultadoHTML(recomendar(quiz));
    }
    box.innerHTML = html;

    const form = $("form", box);
    if (form) {
      form.addEventListener("change", (e) => {
        const t = e.target;
        if (t.name === "sabor") {
          quiz.sabores = $$('input[name="sabor"]:checked', form).map((i) => i.value);
        } else if (t.name === "metodo") quiz.metodo = t.value;
        else if (t.name === "experiencia") quiz.experiencia = t.value;
        $$(".option", form).forEach((l) => l.classList.toggle("is-checked", $("input", l).checked));
        const valido = quiz.paso === 1 ? quiz.sabores.length > 0 : quiz.paso === 2 ? !!quiz.metodo : !!quiz.experiencia;
        $('button[type="submit"]', form).disabled = !valido;
        $("#quiz-hint", box).hidden = valido;
      });
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        quiz.paso++;
        drawQuiz(box, true);
      });
      const back = $("[data-back]", box);
      if (back) back.addEventListener("click", () => { quiz.paso--; drawQuiz(box, true); });
    }
    const restart = $("[data-restart]", box);
    if (restart) {
      restart.addEventListener("click", () => {
        quiz.paso = 1; quiz.sabores = []; quiz.metodo = null; quiz.experiencia = null;
        drawQuiz(box, true);
      });
    }
    const edit = $("[data-edit-answers]", box);
    if (edit) edit.addEventListener("click", () => { quiz.paso = 1; drawQuiz(box, true); });

    if (focus) {
      window.scrollTo(0, 0);
      const h1 = $("h1", box);
      if (h1) { h1.setAttribute("tabindex", "-1"); h1.focus({ preventScroll: true }); }
    }
  }

  function resultadoHTML(r) {
    const R = D.reglas;
    const c = cafeById(r.principal);
    const alt = r.alternativa ? cafeById(r.alternativa) : null;
    const m = metodoById(quiz.metodo);
    const mol = molienda(quiz.metodo);
    const exp = R.experiencias.find((e) => e.id === quiz.experiencia);
    const wa = waLink(mensajePedido(c, formatoTexto("molido", quiz.metodo)));
    return (
      '<header class="page-head"><p class="eyebrow">Tu recomendación</p>' +
      "<h1>Te va a gustar " + esc(c.nombre) + "</h1></header>" +
      '<article class="result-card" ' + accentStyle(c) + ">" +
      '<div class="result-card__media">' + I.cafe(c, cafeIndex(c.id)) + "</div>" +
      '<div class="result-card__body">' +
      '<p class="tag">' + esc(regionById(c.region).nombre) + " · " + esc(procesoDe(c).nombre) + "</p>" +
      '<h2 class="result-card__title">' + esc(c.nombre) + "</h2>" +
      '<ul class="notes">' + c.notas.map((n) => "<li>" + esc(n) + "</li>").join("") + "</ul>" +
      '<h3 class="mini-title">Por qué encaja contigo</h3>' +
      "<p>Elegiste <strong>" + esc(listaY(r.saboresPrincipal)) + "</strong>, y " + esc(c.nombre) +
      " tiene notas de " + esc(listaY(c.notas.map((n) => n.toLowerCase()))) + ".</p>" +
      (r.desempate ? '<p class="muted">' + esc(R.motivoPrioridad[quiz.experiencia] || "") + "</p>" : "") +
      '<div class="grind-box">' + icon("grind") +
      "<div><strong>Molienda sugerida para " + esc(m.enFrase) + ": " + esc(mol.nombre.toLowerCase()) + "</strong>" +
      "<span>" + esc(mol.detalle) + "</span></div></div>" +
      (exp ? '<p class="tip">' + icon("info") + "<span>" + esc(exp.consejo) + "</span></p>" : "") +
      '<div class="btn-stack">' +
      '<a class="btn btn--primary" href="#/cafe/' + esc(c.id) + '">Ver ficha de ' + esc(c.nombre) + "</a>" +
      waButton(wa, "Pedir por WhatsApp") +
      '<a class="btn btn--ghost" href="#/guias/' + esc(m.id) + '">' + I.method(m.icono, "method-icon method-icon--sm") + "<span>Guía de " + esc(m.enFrase) + "</span></a>" +
      "</div></div></article>" +
      (alt
        ? '<section class="alt-card" ' + accentStyle(alt) + ' aria-labelledby="alt-title">' +
          '<span class="alt-card__dot" aria-hidden="true"></span>' +
          '<div><p class="eyebrow">Alternativa</p><h2 id="alt-title" class="alt-card__title">' + esc(alt.nombre) + "</h2>" +
          "<p>" + esc(alt.nombre) + " " + esc(r.motivoAlt) + "</p>" +
          '<p class="muted">Notas: ' + esc(listaY(alt.notas.map((n) => n.toLowerCase()))) + ".</p>" +
          '<a class="link-arrow" href="#/cafe/' + esc(alt.id) + '">Ver ficha de ' + esc(alt.nombre) + icon("right") + "</a></div></section>"
        : "") +
      '<p class="muted small center">Recomendación orientativa según tus respuestas.</p>' +
      '<div class="btn-row center">' +
      '<button type="button" class="btn btn--ghost" data-edit-answers>' + icon("edit") + "<span>Cambiar respuestas</span></button>" +
      '<button type="button" class="btn btn--ghost" data-restart>' + icon("refresh") + "<span>Empezar de nuevo</span></button>" +
      "</div>"
    );
  }

  /* =====================================================================
     3. CATÁLOGO Y FICHAS
     ===================================================================== */
  let filtroRegion = "todas";

  function cafeCard(c) {
    const reg = Store.load().registros[c.id];
    return (
      '<li><article class="cafe-card" ' + accentStyle(c) + ">" +
      '<div class="cafe-card__media">' + I.cafe(c, cafeIndex(c.id)) +
      (reg ? '<span class="badge-tried">' + icon("check") + "Probado</span>" : "") + "</div>" +
      '<div class="cafe-card__body">' +
      '<p class="tag">' + esc(c.perfil) + "</p>" +
      '<h2 class="cafe-card__title"><a href="#/cafe/' + esc(c.id) + '" class="stretched">' + esc(c.nombre) + "</a></h2>" +
      '<dl class="specs">' +
      "<div><dt>Región</dt><dd>" + esc(regionById(c.region).nombre) + "</dd></div>" +
      "<div><dt>Productor</dt><dd>" + esc(c.productor) + "</dd></div>" +
      "<div><dt>Proceso</dt><dd>" + esc(procesoDe(c).nombre) + "</dd></div>" +
      "</dl>" +
      '<ul class="notes">' + c.notas.map((n) => "<li>" + esc(n) + "</li>").join("") + "</ul>" +
      '<div class="cafe-card__foot"><span class="price">' + esc(P.peso) + " · <strong>" + esc(precio()) + "</strong></span>" +
      '<span class="link-arrow" aria-hidden="true">Ver ficha' + icon("right") + "</span></div>" +
      "</div></article></li>"
    );
  }

  function viewCatalogo() {
    const chips = [{ id: "todas", nombre: "Todas" }].concat(D.regiones);
    return {
      section: "catalogo",
      title: "Catálogo",
      html:
        '<div class="container">' + tabsCatalogo("catalogo") +
        '<header class="page-head"><h1>Nuestras variedades</h1>' +
        '<p class="lead">Bolsa de ' + esc(P.peso) + " a " + esc(precio()) + ", en grano o molido. Compara y abre la ficha que te interese.</p></header>" +
        '<div class="chips" role="group" aria-label="Filtrar por región">' +
        chips.map((r) =>
          '<button type="button" class="chip" data-region="' + esc(r.id) + '" aria-pressed="' + (filtroRegion === r.id) + '">' + esc(r.nombre) + "</button>"
        ).join("") + "</div>" +
        '<p class="sr-only" aria-live="polite" id="cat-count"></p>' +
        '<ul class="cafe-grid" id="cat-list"></ul></div>',
      mount: function (root) {
        const list = $("#cat-list", root);
        const draw = () => {
          const items = D.cafes.filter((c) => filtroRegion === "todas" || c.region === filtroRegion);
          list.innerHTML = items.map(cafeCard).join("");
          $("#cat-count", root).textContent = items.length + (items.length === 1 ? " variedad" : " variedades");
          $$(".chip", root).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.region === filtroRegion)));
        };
        $$(".chip", root).forEach((b) => b.addEventListener("click", () => { filtroRegion = b.dataset.region; draw(); }));
        draw();
      }
    };
  }

  function pasaporteMini(c) {
    const reg = Store.load().registros[c.id];
    if (!reg) {
      return (
        '<div class="pp-mini"><div><strong>¿Ya lo probaste?</strong><span>Regístralo en tu pasaporte cafetero.</span></div>' +
        '<button type="button" class="btn btn--ghost btn--sm" data-pp="' + esc(c.id) + '">' + icon("passport") + "<span>Marcar como probado</span></button></div>"
      );
    }
    return (
      '<div class="pp-mini is-done"><div><strong>' + icon("check") + "En tu pasaporte</strong>" +
      "<span>" + (reg.calificacion ? starsView(reg.calificacion) : "Sin calificación") +
      (reg.favorito ? ' · <span class="fav-inline">' + icon("heart") + "Favorito</span>" : "") + "</span></div>" +
      '<button type="button" class="btn btn--ghost btn--sm" data-pp="' + esc(c.id) + '">' + icon("edit") + "<span>Editar</span></button></div>"
    );
  }

  function viewCafe(id) {
    const c = cafeById(id);
    if (!c) return viewNoEncontrado("No encontramos esa variedad.");
    const reg = regionById(c.region);
    const pro = procesoDe(c);
    const metodoInicial = quiz.metodo || "v60";
    const tipoInicial = quiz.metodo ? "molido" : "grano";
    return {
      section: "catalogo",
      title: c.nombre,
      html:
        '<div class="container">' +
        '<a class="back-link" href="#/catalogo">' + icon("left") + "<span>Catálogo</span></a>" +
        '<article class="ficha" ' + accentStyle(c) + ">" +
        '<div class="ficha__media">' + I.cafe(c, cafeIndex(c.id)) + "</div>" +
        '<div class="ficha__body">' +
        '<header><p class="eyebrow">Ficha de origen</p><h1>' + esc(c.nombre) + "</h1>" +
        '<p class="lead">' + esc(c.perfil) + "</p></header>" +
        '<dl class="ficha__grid">' +
        "<div><dt>Variedad</dt><dd>" + esc(c.nombre) + "</dd></div>" +
        '<div><dt>Región</dt><dd><a href="#/origen" data-origen="' + esc(reg.id) + '">' + esc(reg.nombre) + "</a></dd></div>" +
        "<div><dt>Productor</dt><dd>" + esc(c.productor) + "</dd></div>" +
        "<div><dt>Proceso</dt><dd>" + esc(pro.nombre) + "</dd></div>" +
        "</dl>" +
        '<h2 class="mini-title">Notas sensoriales</h2>' +
        '<ul class="notes notes--lg">' + c.notas.map((n) => "<li>" + esc(n) + "</li>").join("") + "</ul>" +

        '<form class="buy" id="pedido" novalidate>' +
        '<div class="buy__head"><div><span class="muted small">Presentación</span><strong>Bolsa de ' + esc(P.peso) + "</strong></div>" +
        '<span class="buy__price">' + esc(precio()) + "</span></div>" +
        '<fieldset class="seg"><legend>¿Cómo lo quieres?</legend><div class="seg__opts">' +
        P.formatos.map((f) =>
          '<label><input type="radio" name="formato" value="' + esc(f.id) + '"' + (f.id === tipoInicial ? " checked" : "") + "><span>" + esc(f.nombre) + "</span></label>"
        ).join("") + "</div></fieldset>" +
        '<div class="field" data-metodo-wrap><label for="metodo-molienda">Molido para</label>' +
        '<select id="metodo-molienda">' +
        D.metodos.map((m) =>
          '<option value="' + esc(m.id) + '"' + (m.id === metodoInicial ? " selected" : "") + ">" + esc(m.nombre) + "</option>"
        ).join("") + "</select></div>" +
        '<p class="muted small" data-grind-hint></p>' +
        waButton(waLink(mensajePedido(c, "en grano")), "Solicitar por WhatsApp", "btn--block") +
        '<p class="muted small">El pedido y la disponibilidad se confirman por WhatsApp.</p>' +
        "</form>" +

        '<section class="pp-wrap" data-pp-wrap>' + pasaporteMini(c) + "</section>" +

        '<section class="process-box"><h2 class="mini-title">Proceso: ' + esc(pro.nombre.toLowerCase()) + "</h2>" +
        "<p>" + esc(pro.descripcion) + "</p>" +
        '<p class="muted small">Descripción general del proceso; cada productor aplica su propio método.</p></section>' +

        '<div class="btn-row">' +
        '<a class="btn btn--ghost" href="#/guias">' + icon("book") + "<span>Cómo prepararlo</span></a>" +
        '<button type="button" class="btn btn--ghost" data-share>' + icon("share") + "<span>Compartir ficha</span></button>" +
        "</div>" +
        "</div></article>" +
        '<section class="more"><h2 class="section-title">Otras variedades</h2><ul class="mini-list">' +
        D.cafes.filter((o) => o.id !== c.id).map((o) =>
          '<li><a href="#/cafe/' + esc(o.id) + '" ' + accentStyle(o) + '><span class="dot" aria-hidden="true"></span><span><strong>' + esc(o.nombre) + "</strong><span>" + esc(o.perfil) + "</span></span>" + icon("right") + "</a></li>"
        ).join("") + "</ul></section>" +
        "</div>",
      mount: function (root) {
        const form = $("#pedido", root);
        const sel = $("#metodo-molienda", form);
        const wrap = $("[data-metodo-wrap]", form);
        const hint = $("[data-grind-hint]", form);
        const wa = $("[data-wa]", form);
        const update = () => {
          const tipo = $('input[name="formato"]:checked', form).value;
          wrap.hidden = tipo !== "molido";
          hint.textContent = tipo === "molido"
            ? "Molienda sugerida: " + molienda(sel.value).nombre.toLowerCase() + ". " + molienda(sel.value).detalle
            : "Ideal si tienes molino: muele justo antes de preparar.";
          wa.href = waLink(mensajePedido(c, formatoTexto(tipo, sel.value)));
        };
        form.addEventListener("change", update);
        form.addEventListener("submit", (e) => e.preventDefault());
        update();

        const ppWrap = $("[data-pp-wrap]", root);
        ppWrap.addEventListener("click", (e) => {
          const b = e.target.closest("[data-pp]");
          if (b) abrirRegistro(b.dataset.pp, () => { ppWrap.innerHTML = pasaporteMini(c); });
        });
        $("[data-share]", root).addEventListener("click", () => compartir(urlDe("#/cafe/" + c.id), c.nombre + " · Kafi Experience"));
        $("[data-origen]", root).addEventListener("click", (e) => {
          e.preventDefault();
          origenFoco = c.region;
          location.hash = "#/origen";
        });
      }
    };
  }

  /* =====================================================================
     ORIGEN
     ===================================================================== */
  let origenFoco = null;

  function esquemaOrigen() {
    const W = 260, X0 = 34, Y0 = 26, LON0 = -81, LAT0 = -5, SPAN = 13;
    const px = (lon) => X0 + ((lon - LON0) / SPAN) * W;
    const py = (lat) => Y0 + ((LAT0 - lat) / SPAN) * W;
    const dest = D.destino;
    const dx = px(dest.lon), dy = py(dest.lat);
    let lines = "", dots = "";
    D.regiones.forEach((r) => {
      const x = px(r.lon), y = py(r.lat);
      lines += '<path d="M' + x.toFixed(1) + " " + y.toFixed(1) + " L" + dx.toFixed(1) + " " + dy.toFixed(1) + '" class="map__route"/>';
      dots +=
        '<g class="map__origin"><circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="9"/>' +
        '<text x="' + (x + 15).toFixed(1) + '" y="' + (y + 5).toFixed(1) + '">' + esc(r.nombre) + "</text></g>";
    });
    dots +=
      '<g class="map__dest"><rect x="' + (dx - 8).toFixed(1) + '" y="' + (dy - 8).toFixed(1) + '" width="16" height="16" rx="4"/>' +
      '<text x="' + (dx - 15).toFixed(1) + '" y="' + (dy + 5).toFixed(1) + '" text-anchor="end">' + esc(dest.nombre) + "</text></g>";
    return (
      '<svg class="map" viewBox="0 0 320 320" role="img" aria-labelledby="map-t map-d">' +
      '<title id="map-t">Esquema de origen</title>' +
      '<desc id="map-d">Ubicación aproximada de ' + esc(listaY(D.regiones.map((r) => r.nombre))) + " respecto a " + esc(dest.nombre) + ".</desc>" +
      '<text x="296" y="30" class="map__n" text-anchor="middle">N</text><path d="M296 36v22M290 44l6-8 6 8" class="map__arrow"/>' +
      lines + dots + "</svg>"
    );
  }

  function viewOrigen() {
    return {
      section: "origen",
      title: "Origen",
      html:
        '<div class="container">' + tabsCatalogo("origen") +
        '<header class="page-head"><h1>De dónde viene tu café</h1>' +
        '<p class="lead">Nuestras variedades llegan de tres zonas cafetaleras del Perú hasta ' + esc(C.ciudad) + ".</p></header>" +
        '<div class="origin-layout">' +
        '<figure class="map-card">' + esquemaOrigen() +
        '<figcaption><span class="legend"><span class="legend__o"></span>Región de origen</span>' +
        '<span class="legend"><span class="legend__d"></span>' + esc(C.marca) + ", " + esc(C.ciudad) + "</span>" +
        '<span class="muted small">Esquema referencial, no es un mapa a escala.</span></figcaption></figure>' +
        '<div class="region-list">' +
        D.regiones.map((r) => {
          const cafes = D.cafes.filter((c) => c.region === r.id);
          return (
            '<section class="region-card" id="region-' + esc(r.id) + '" aria-labelledby="rt-' + esc(r.id) + '">' +
            '<div class="region-card__media">' + I.region(r.id) + "</div>" +
            '<div class="region-card__body"><p class="tag">' + esc(r.zona) + "</p>" +
            '<h2 id="rt-' + esc(r.id) + '">' + esc(r.nombre) + "</h2>" +
            '<ul class="producer-list">' +
            cafes.map((c) =>
              '<li><a href="#/cafe/' + esc(c.id) + '" ' + accentStyle(c) + '><span class="dot" aria-hidden="true"></span>' +
              "<span><strong>" + esc(c.nombre) + "</strong><span>" + esc(c.productor) + " · " + esc(procesoDe(c).nombre) + "</span></span>" +
              icon("right") + "</a></li>"
            ).join("") +
            "</ul></div></section>"
          );
        }).join("") +
        "</div></div>" +
        '<section aria-labelledby="proc-title"><h2 id="proc-title" class="section-title">Los procesos</h2>' +
        '<p class="muted">Descripciones generales; cada productor aplica su propio método.</p>' +
        '<ul class="process-grid">' +
        Object.keys(D.procesos).map((k) => {
          const p = D.procesos[k];
          const cafes = D.cafes.filter((c) => c.proceso === k).map((c) => c.nombre);
          return '<li class="process-card"><h3>' + esc(p.nombre) + "</h3><p>" + esc(p.descripcion) + "</p>" +
            (cafes.length ? '<p class="muted small">En el catálogo: ' + esc(listaY(cafes)) + ".</p>" : "") + "</li>";
        }).join("") +
        "</ul></section></div>",
      mount: function (root) {
        if (origenFoco) {
          const el = $("#region-" + origenFoco, root);
          origenFoco = null;
          if (el) {
            requestAnimationFrame(() => {
              el.scrollIntoView({ behavior: "smooth", block: "start" });
              el.classList.add("is-highlight");
            });
          }
        }
      }
    };
  }

  /* =====================================================================
     4. GUÍAS DE PREPARACIÓN
     ===================================================================== */
  function viewGuias() {
    return {
      section: "guias",
      title: "Guías de preparación",
      html:
        '<div class="container">' + tabsPreparar("guias") +
        '<header class="page-head"><h1>Prepáralo en casa</h1>' +
        '<p class="lead">Elige tu método y sigue los pasos.</p></header>' +
        '<p class="notice">' + icon("info") + "<span>" + esc(D.guias.aviso) + "</span></p>" +
        '<ul class="method-grid">' +
        D.metodos.map((m) => {
          const g = D.guias[m.id];
          if (!g) return "";
          return (
            '<li><a class="method-card" href="#/guias/' + esc(m.id) + '">' +
            '<span class="method-card__icon">' + I.method(m.icono) + "</span>" +
            '<span class="method-card__text"><strong>' + esc(m.nombre) + "</strong><span>" + esc(g.resumen) + "</span>" +
            '<span class="meta">' + icon("clock") + esc(g.tiempoTotal) + " · " + icon("grind") + "Molienda " + esc(molienda(m.id).nombre.toLowerCase()) + "</span></span>" +
            icon("right", "icon module-card__arrow") + "</a></li>"
          );
        }).join("") +
        "</ul>" +
        '<a class="cta-card" href="#/calculadora">' + icon("calc") +
        "<span><strong>¿Otra cantidad de agua?</strong><span>Calcula los gramos de café para V60 o prensa francesa.</span></span>" + icon("right") + "</a>" +
        "</div>"
    };
  }

  function mmss(s) {
    const m = Math.floor(s / 60), r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function viewGuia(id) {
    const m = metodoById(id);
    const g = D.guias[id];
    if (!m || !g) return viewNoEncontrado("No encontramos esa guía.");
    const mol = molienda(id);
    const receta = g.receta.concat([{ k: "Molienda", v: mol.nombre }, { k: "Tiempo total", v: g.tiempoTotal }]);
    const conTiempos = g.pasos.some((p) => typeof p.seg === "number");
    return {
      section: "guias",
      title: "Guía " + m.nombre,
      html:
        '<div class="container container--narrow">' +
        '<a class="back-link" href="#/guias">' + icon("left") + "<span>Guías</span></a>" +
        '<header class="page-head page-head--icon"><span class="page-head__icon">' + I.method(m.icono) + "</span>" +
        '<div><p class="eyebrow">Guía de preparación</p><h1>' + esc(m.nombre) + "</h1>" +
        '<p class="lead">' + esc(g.resumen) + "</p></div></header>" +
        '<p class="notice">' + icon("info") + "<span>" + esc(D.guias.aviso) + "</span></p>" +
        '<section class="recipe" aria-labelledby="rec-t"><h2 id="rec-t" class="mini-title">Receta base</h2><dl class="recipe__grid">' +
        receta.map((r) => "<div><dt>" + esc(r.k) + "</dt><dd>" + esc(r.v) + "</dd></div>").join("") +
        "</dl>" +
        '<p class="muted small">Molienda ' + esc(mol.nombre.toLowerCase()) + ": " + esc(mol.detalle) + "</p>" +
        (g.usaProporcion
          ? '<a class="link-arrow" href="#/calculadora" data-calc="' + esc(id) + '">Calcular para otra cantidad de agua' + icon("right") + "</a>"
          : '<p class="muted small">Este método no usa la fórmula de proporción: sigue las indicaciones específicas.</p>') +
        "</section>" +
        '<section aria-labelledby="eq-t"><h2 id="eq-t" class="mini-title">Necesitas</h2><ul class="equip">' +
        g.equipo.map((e) => "<li>" + icon("check") + "<span>" + esc(e) + "</span></li>").join("") + "</ul></section>" +
        '<section class="timer" aria-label="Cronómetro">' +
        '<span class="timer__time" id="timer-time" aria-live="off">0:00</span>' +
        '<div class="timer__btns">' +
        '<button type="button" class="btn btn--primary btn--sm" id="timer-toggle">' + icon("play") + "<span>Iniciar</span></button>" +
        '<button type="button" class="btn btn--ghost btn--sm" id="timer-reset">' + icon("refresh") + "<span>Reiniciar</span></button>" +
        "</div>" +
        (conTiempos ? '<p class="muted small timer__hint">El paso en curso se resalta según el tiempo.</p>' : "") +
        "</section>" +
        '<section aria-labelledby="steps-t"><h2 id="steps-t" class="mini-title">Pasos</h2><ol class="step-list">' +
        g.pasos.map((p) =>
          "<li" + (typeof p.seg === "number" ? ' data-seg="' + p.seg + '"' : "") + ">" +
          '<div class="step-list__head"><strong>' + esc(p.titulo) + "</strong>" +
          (p.tiempo ? '<span class="time-pill">' + icon("clock") + esc(p.tiempo) + "</span>" : "") + "</div>" +
          "<p>" + esc(p.detalle) + "</p></li>"
        ).join("") + "</ol></section>" +
        '<section class="tips" aria-labelledby="tips-t"><h2 id="tips-t" class="mini-title">Si quieres ajustar</h2><ul>' +
        g.ajustes.map((a) => "<li>" + esc(a) + "</li>").join("") + "</ul></section>" +
        '<nav class="other-methods" aria-label="Otros métodos"><h2 class="mini-title">Otros métodos</h2><div class="chips">' +
        D.metodos.filter((o) => o.id !== id).map((o) => '<a class="chip" href="#/guias/' + esc(o.id) + '">' + esc(o.nombre) + "</a>").join("") +
        "</div></nav>" +
        "</div>",
      mount: function (root) {
        const timeEl = $("#timer-time", root);
        const toggle = $("#timer-toggle", root);
        const steps = $$(".step-list li[data-seg]", root);
        let t0 = null, acc = 0, iv = null;
        const elapsed = () => Math.floor((acc + (t0 ? Date.now() - t0 : 0)) / 1000);
        const paint = () => {
          const s = elapsed();
          timeEl.textContent = mmss(s);
          let cur = null;
          if (t0 || acc) steps.forEach((li) => { if (Number(li.dataset.seg) <= s) cur = li; });
          steps.forEach((li) => {
            const on = li === cur;
            li.classList.toggle("is-current", on);
            if (on) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
          });
        };
        const setBtn = (running) => {
          toggle.innerHTML = icon(running ? "pause" : "play") + "<span>" + (running ? "Pausar" : acc ? "Continuar" : "Iniciar") + "</span>";
        };
        toggle.addEventListener("click", () => {
          if (t0) { acc += Date.now() - t0; t0 = null; clearInterval(iv); setBtn(false); }
          else { t0 = Date.now(); iv = setInterval(paint, 250); setBtn(true); }
          paint();
        });
        $("#timer-reset", root).addEventListener("click", () => {
          clearInterval(iv); t0 = null; acc = 0; setBtn(false); paint();
        });
        const calc = $("[data-calc]", root);
        if (calc) calc.addEventListener("click", () => { calcState.metodo = calc.dataset.calc; });
        cleanups.push(() => clearInterval(iv));
      }
    };
  }

  /* =====================================================================
     5. CALCULADORA CAFETERA
     ===================================================================== */
  const K = C.calculadora;
  const calcState = { metodo: K.metodos[0], agua: K.aguaInicial, ratio: K.proporcionInicial };

  function viewCalculadora() {
    if (K.metodos.indexOf(calcState.metodo) < 0) calcState.metodo = K.metodos[0];
    return {
      section: "calculadora",
      title: "Calculadora cafetera",
      html:
        '<div class="container container--narrow">' + tabsPreparar("calculadora") +
        '<header class="page-head"><h1>Calculadora cafetera</h1>' +
        '<p class="lead">¿Cuánto café necesitas? Ajusta el agua y la proporción.</p></header>' +
        '<form class="calc" id="calc" novalidate>' +
        '<fieldset class="seg"><legend>Método</legend><div class="seg__opts">' +
        K.metodos.map((id) => {
          const m = metodoById(id);
          return '<label><input type="radio" name="metodo" value="' + esc(id) + '"' + (id === calcState.metodo ? " checked" : "") + "><span>" + esc(m.nombre) + "</span></label>";
        }).join("") + "</div></fieldset>" +
        '<div class="field"><div class="field__row"><label for="agua-num">Agua</label>' +
        '<span class="num-input"><input id="agua-num" type="number" inputmode="numeric" min="' + K.aguaMin + '" max="' + K.aguaMax + '" step="' + K.aguaPaso + '" value="' + calcState.agua + '" aria-describedby="agua-help"><span>ml</span></span></div>' +
        '<input id="agua-range" type="range" min="' + K.aguaMin + '" max="' + K.aguaMax + '" step="' + K.aguaPaso + '" value="' + calcState.agua + '" aria-label="Agua en mililitros">' +
        '<div class="range-labels" aria-hidden="true"><span>' + K.aguaMin + " ml</span><span>" + K.aguaMax + " ml</span></div>" +
        '<p class="muted small" id="agua-help">Entre ' + K.aguaMin + " y " + K.aguaMax + " ml.</p>" +
        '<p class="error" id="agua-error" hidden>Ingresa un valor entre ' + K.aguaMin + " y " + K.aguaMax + " ml.</p></div>" +
        '<fieldset class="ratio"><legend>Proporción café : agua</legend><div class="ratio__opts">' +
        K.proporciones.map((r) =>
          '<label><input type="radio" name="ratio" value="' + r + '"' + (r === calcState.ratio ? " checked" : "") + "><span>1:" + r + "</span></label>"
        ).join("") + "</div>" +
        '<div class="range-labels"><span>Más intenso</span><span>Más ligero</span></div></fieldset>' +
        '<output class="calc-result" id="calc-out" for="agua-num agua-range" aria-live="polite"></output>' +
        "</form>" +
        '<div class="btn-stack" id="calc-links"></div>' +
        "</div>",
      mount: function (root) {
        const form = $("#calc", root);
        const nInput = $("#agua-num", form);
        const rInput = $("#agua-range", form);
        const err = $("#agua-error", form);
        const out = $("#calc-out", form);
        const links = $("#calc-links", root);
        const draw = () => {
          const g = calcState.agua / calcState.ratio;
          const m = metodoById(calcState.metodo);
          const mol = molienda(calcState.metodo);
          out.innerHTML =
            '<span class="calc-result__main"><span class="calc-result__num">' + num.format(g) + '</span> g <span class="calc-result__unit">de café</span></span>' +
            '<span class="calc-result__sub">' + icon("drop") + num.format(calcState.agua) + " ml de agua · proporción 1:" + calcState.ratio + "</span>" +
            '<span class="calc-result__formula">' + num.format(calcState.agua) + " ml ÷ " + calcState.ratio + " = " + num.format(g) + " g</span>" +
            '<span class="calc-result__grind">' + icon("grind") + "Molienda sugerida para " + esc(m.enFrase) + ": " + esc(mol.nombre.toLowerCase()) + "</span>";
          links.innerHTML =
            '<a class="btn btn--ghost" href="#/guias/' + esc(m.id) + '">' + I.method(m.icono, "method-icon method-icon--sm") + "<span>Ver guía de " + esc(m.enFrase) + "</span></a>";
        };
        nInput.addEventListener("input", () => {
          const v = Number(nInput.value);
          const ok = nInput.value !== "" && v >= K.aguaMin && v <= K.aguaMax;
          err.hidden = ok;
          nInput.setAttribute("aria-invalid", String(!ok));
          if (ok) { calcState.agua = v; rInput.value = v; draw(); }
        });
        nInput.addEventListener("blur", () => {
          let v = Number(nInput.value);
          if (!nInput.value || isNaN(v)) v = calcState.agua;
          v = Math.min(K.aguaMax, Math.max(K.aguaMin, v));
          calcState.agua = v; nInput.value = v; rInput.value = v;
          err.hidden = true; nInput.setAttribute("aria-invalid", "false");
          draw();
        });
        rInput.addEventListener("input", () => {
          calcState.agua = Number(rInput.value);
          nInput.value = calcState.agua;
          err.hidden = true; nInput.setAttribute("aria-invalid", "false");
          draw();
        });
        form.addEventListener("change", (e) => {
          if (e.target.name === "ratio") calcState.ratio = Number(e.target.value);
          if (e.target.name === "metodo") calcState.metodo = e.target.value;
          draw();
        });
        form.addEventListener("submit", (e) => e.preventDefault());
        draw();
      }
    };
  }

  /* =====================================================================
     6. MI PASAPORTE CAFETERO
     ===================================================================== */
  function starsView(n) {
    let s = '<span class="stars" role="img" aria-label="' + n + ' de 5 estrellas">';
    for (let i = 1; i <= 5; i++) s += icon("star", "icon star" + (i <= n ? " is-on" : ""));
    return s + "</span>";
  }

  function abrirRegistro(id, onDone) {
    const c = cafeById(id);
    const reg = Store.load().registros[id];
    const cal = reg ? reg.calificacion : null;
    let stars = "";
    for (let i = 1; i <= 5; i++) {
      stars +=
        '<input type="radio" name="cal" id="cal-' + i + '" value="' + i + '"' + (cal === i ? " checked" : "") + ">" +
        '<label for="cal-' + i + '" data-v="' + i + '">' + icon("star") + '<span class="sr-only">' + i + (i === 1 ? " estrella" : " estrellas") + "</span></label>";
    }
    sheet.innerHTML =
      '<form class="sheet__form" ' + accentStyle(c) + ">" +
      '<div class="sheet__head"><div><p class="eyebrow">Mi pasaporte</p><h2 id="sheet-title">' + esc(c.nombre) + "</h2></div>" +
      '<button type="button" class="icon-btn" data-close aria-label="Cerrar">' + icon("close") + "</button></div>" +
      "<p class=\"muted\">" + (reg ? "Edita tu registro." : "Guárdalo como probado y, si quieres, califícalo.") + "</p>" +
      '<fieldset class="stars-input"><legend>Calificación <span class="muted">(opcional)</span></legend>' +
      '<div class="stars-input__row">' + stars + "</div>" +
      '<button type="button" class="text-btn" data-clear-cal' + (cal ? "" : " hidden") + ">Quitar calificación</button></fieldset>" +
      '<label class="switch"><input type="checkbox" name="fav"' + (reg && reg.favorito ? " checked" : "") + ">" +
      '<span class="switch__track" aria-hidden="true"></span><span>' + icon("heart") + "Marcar como favorito</span></label>" +
      '<div class="field"><label for="pp-nota">Nota personal <span class="muted">(opcional)</span></label>' +
      '<textarea id="pp-nota" name="nota" rows="3" maxlength="200" placeholder="Ej.: lo preparé en V60, muy dulce">' + esc(reg ? reg.nota : "") + "</textarea></div>" +
      '<div class="btn-stack">' +
      '<button type="submit" class="btn btn--primary">' + icon("check") + "<span>" + (reg ? "Guardar cambios" : "Guardar como probado") + "</span></button>" +
      (reg ? '<button type="button" class="btn btn--danger" data-remove>' + icon("trash") + "<span>Quitar del pasaporte</span></button>" : "") +
      "</div></form>";

    const form = $("form", sheet);
    const paintStars = () => {
      const v = Number(($('input[name="cal"]:checked', form) || {}).value || 0);
      $$(".stars-input label", form).forEach((l) => l.classList.toggle("is-on", Number(l.dataset.v) <= v));
      $("[data-clear-cal]", form).hidden = !v;
    };
    form.addEventListener("change", paintStars);
    $("[data-clear-cal]", form).addEventListener("click", () => {
      $$('input[name="cal"]', form).forEach((i) => (i.checked = false));
      paintStars();
    });
    paintStars();
    const close = () => sheet.close();
    $("[data-close]", form).addEventListener("click", close);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const v = Number(($('input[name="cal"]:checked', form) || {}).value || 0);
      setRegistro(id, {
        calificacion: v || null,
        favorito: $('input[name="fav"]', form).checked,
        nota: $("#pp-nota", form).value.trim().slice(0, 200),
        fecha: reg ? reg.fecha : new Date().toISOString()
      });
      close();
      toast(reg ? "Registro actualizado" : c.nombre + " se añadió a tu pasaporte");
      if (onDone) onDone();
    });
    const rm = $("[data-remove]", form);
    if (rm) {
      rm.addEventListener("click", () => {
        setRegistro(id, null);
        close();
        toast(c.nombre + " se quitó de tu pasaporte");
        if (onDone) onDone();
      });
    }
    sheet.showModal();
  }

  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });

  function viewPasaporte() {
    return {
      section: "pasaporte",
      title: "Mi pasaporte cafetero",
      html: '<div class="container container--narrow" id="pp"></div>',
      mount: function (root) {
        const box = $("#pp", root);
        const draw = () => {
          const regs = Store.load().registros;
          const n = Object.keys(regs).length;
          const favs = D.cafes.filter((c) => regs[c.id] && regs[c.id].favorito);
          const pct = Math.round((n / totalCafes) * 100);
          box.innerHTML =
            '<header class="page-head"><p class="eyebrow">Mi pasaporte cafetero</p><h1>' +
            (n === totalCafes ? "¡Probaste todas las variedades!" : "Tu recorrido cafetero") + "</h1></header>" +
            (!Store.ok ? '<p class="notice notice--warn">' + icon("info") + "<span>Este navegador no permite guardar datos: tus registros se perderán al recargar la página.</span></p>" : "") +
            '<section class="pp-progress" aria-label="Progreso">' +
            '<div class="pp-progress__count"><strong>' + n + " de " + totalCafes + "</strong><span>variedades probadas</span></div>" +
            '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + totalCafes + '" aria-valuenow="' + n + '" aria-label="Variedades probadas"><span style="width:' + pct + '%"></span></div>' +
            '<ul class="stamps" aria-hidden="true">' +
            D.cafes.map((c) => '<li class="' + (regs[c.id] ? "is-on" : "") + '" ' + accentStyle(c) + ">" + (regs[c.id] ? icon("check") : icon("bean")) + "<span>" + esc(c.nombre) + "</span></li>").join("") +
            "</ul>" +
            (favs.length ? '<p class="pp-favs">' + icon("heart") + "<span>Tus favoritos: <strong>" + esc(listaY(favs.map((c) => c.nombre))) + "</strong></span></p>" : "") +
            "</section>" +
            (n === 0
              ? '<section class="empty"><div class="empty__icon">' + icon("passport") + "</div>" +
                "<h2>Tu pasaporte está vacío</h2>" +
                "<p>Cada vez que pruebes una variedad, regístrala aquí, califícala y marca tus favoritas. Se guarda en este navegador, sin cuenta.</p>" +
                '<div class="btn-row center"><a class="btn btn--primary" href="#/encuentra">Encuentra tu café</a>' +
                '<a class="btn btn--ghost" href="#/catalogo">Ver catálogo</a></div></section>'
              : "") +
            '<h2 class="section-title">Variedades</h2>' +
            '<ul class="pp-list">' +
            D.cafes.map((c) => {
              const r = regs[c.id];
              return (
                '<li class="pp-card' + (r ? " is-done" : "") + '" ' + accentStyle(c) + ">" +
                '<span class="pp-card__stamp" aria-hidden="true">' + (r ? icon("check") : icon("bean")) + "</span>" +
                '<div class="pp-card__body">' +
                '<h3><a href="#/cafe/' + esc(c.id) + '">' + esc(c.nombre) + "</a></h3>" +
                '<p class="muted small">' + esc(regionById(c.region).nombre) + " · " + esc(procesoDe(c).nombre) + "</p>" +
                (r
                  ? '<p class="pp-card__rating">' + (r.calificacion ? starsView(r.calificacion) : '<span class="muted small">Sin calificación</span>') + "</p>" +
                    (r.nota ? '<p class="pp-card__note">“' + esc(r.nota) + "”</p>" : "") +
                    '<p class="muted small">Registrado el ' + esc(fecha.format(new Date(r.fecha))) + "</p>"
                  : '<p class="muted small">Aún no registrado</p>') +
                "</div>" +
                '<div class="pp-card__actions">' +
                (r
                  ? '<button type="button" class="icon-btn fav-btn" data-fav="' + esc(c.id) + '" aria-pressed="' + r.favorito + '" aria-label="' + (r.favorito ? "Quitar de favoritos: " : "Marcar como favorito: ") + esc(c.nombre) + '">' + icon("heart") + "</button>" +
                    '<button type="button" class="btn btn--ghost btn--sm" data-edit="' + esc(c.id) + '" aria-label="Editar registro de ' + esc(c.nombre) + '">' + icon("edit") + "<span>Editar</span></button>"
                  : '<button type="button" class="btn btn--primary btn--sm" data-add="' + esc(c.id) + '" aria-label="Registrar ' + esc(c.nombre) + ' como probado">' + icon("check") + "<span>Lo probé</span></button>") +
                "</div></li>"
              );
            }).join("") +
            "</ul>" +
            (n > 0 ? '<div class="center"><button type="button" class="text-btn text-btn--danger" data-reset>' + icon("trash") + "Borrar todos los registros</button></div>" : "");
        };
        box.addEventListener("click", (e) => {
          const add = e.target.closest("[data-add]");
          const ed = e.target.closest("[data-edit]");
          const fav = e.target.closest("[data-fav]");
          const reset = e.target.closest("[data-reset]");
          if (add) abrirRegistro(add.dataset.add, draw);
          else if (ed) abrirRegistro(ed.dataset.edit, draw);
          else if (fav) {
            const id = fav.dataset.fav;
            const r = Store.load().registros[id];
            if (r) {
              r.favorito = !r.favorito;
              setRegistro(id, r);
              draw();
              const again = $('[data-fav="' + id + '"]', box);
              if (again) again.focus();
              toast(r.favorito ? "Añadido a favoritos" : "Quitado de favoritos");
            }
          } else if (reset) {
            if (window.confirm("¿Borrar todos los registros de tu pasaporte? Esta acción no se puede deshacer.")) {
              Store.save({ registros: {} });
              draw();
              toast("Pasaporte reiniciado");
            }
          }
        });
        draw();
      }
    };
  }

  /* =====================================================================
     NO ENCONTRADO
     ===================================================================== */
  function viewNoEncontrado(msg) {
    return {
      section: "",
      title: "Página no encontrada",
      html:
        '<div class="container container--narrow"><section class="empty">' +
        '<div class="empty__icon">' + icon("compass") + "</div>" +
        "<h1>" + esc(msg || "No encontramos esta página.") + "</h1>" +
        "<p>Puede que el enlace esté incompleto. Te dejamos algunos caminos:</p>" +
        '<div class="btn-row center"><a class="btn btn--primary" href="#/">Ir al inicio</a>' +
        '<a class="btn btn--ghost" href="#/catalogo">Ver catálogo</a></div></section></div>'
    };
  }

  /* =====================================================================
     ARRANQUE
     ===================================================================== */
  // Permite también enlaces del tipo ?cafe=tabi (útil para algunos generadores de QR)
  (function redirigirQuery() {
    try {
      const p = new URLSearchParams(location.search);
      const id = p.get("cafe");
      if (id && !location.hash) {
        history.replaceState(null, "", location.pathname + "#/cafe/" + encodeURIComponent(id));
      }
    } catch (e) { /* sin soporte */ }
  })();

  $("[data-skip]").addEventListener("click", (e) => {
    e.preventDefault();
    const h1 = $("h1", app);
    const target = h1 || app;
    target.setAttribute("tabindex", "-1");
    target.focus();
  });

  buildNav();
  window.addEventListener("hashchange", render);
  render();
})();
