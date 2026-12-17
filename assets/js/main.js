(function () {
  var root = document.documentElement;
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  /* ---------- Tema: system | light | dark ---------- */
  function savedTheme() {
    try { return localStorage.getItem("theme") || "system"; } catch (e) { return "system"; }
  }
  function applyTheme(choice) {
    var resolved = choice === "system" ? (mq.matches ? "dark" : "light") : choice;
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-theme-choice", choice);
    document.querySelectorAll("[data-theme-choice]").forEach(function (b) {
      if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(b.getAttribute("data-theme-choice") === choice));
    });
  }
  document.querySelectorAll("button[data-theme-choice]").forEach(function (b) {
    b.addEventListener("click", function () {
      var c = b.getAttribute("data-theme-choice");
      try { localStorage.setItem("theme", c); } catch (e) {}
      applyTheme(c);
    });
  });
  mq.addEventListener("change", function () { if (savedTheme() === "system") applyTheme("system"); });
  applyTheme(savedTheme());

  /* ---------- Menu mobile ---------- */
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  if (header && toggle) {
    toggle.addEventListener("click", function () {
      var open = header.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? toggle.getAttribute("data-close") : toggle.getAttribute("data-open"));
    });
    var closeMenu = function () { header.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", toggle.getAttribute("data-open")); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", function (e) { if (header.classList.contains("nav-open") && !header.contains(e.target)) closeMenu(); });
    header.querySelectorAll("nav a").forEach(function (a) {
      a.addEventListener("click", function () { header.classList.remove("nav-open"); toggle.setAttribute("aria-expanded", "false"); });
    });
  }

  /* ---------- Animação de entrada ao rolar ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add("in"); }); }

  /* ---------- Integrações (abas) ---------- */
  document.querySelectorAll("[data-integ]").forEach(function (sec) {
    var tabs = [].slice.call(sec.querySelectorAll('[role="tab"]'));
    function select(tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : e.key === "Home" ? 0 : e.key === "End" ? tabs.length - 1 : null;
        if (n === null) return;
        e.preventDefault(); select(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
    select(tabs[0]);
  });

  /* ---------- Integrações (filtro por categoria) ---------- */
  document.querySelectorAll("[data-integ-filter]").forEach(function (bar) {
    var btns = [].slice.call(bar.querySelectorAll("button"));
    var rows = [].slice.call(document.querySelectorAll(".integ-list li"));
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        var c = b.getAttribute("data-cat");
        btns.forEach(function (o) { o.setAttribute("aria-pressed", o === b ? "true" : "false"); });
        rows.forEach(function (r) { r.hidden = !!c && r.getAttribute("data-cat") !== c; });
        rows.forEach(function (r) { var a = r.querySelector(".reveal"); if (a) a.classList.add("in"); });
      });
    });
  });

  /* ---------- Formulário de contato (abre o WhatsApp) ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements, erro = document.getElementById("cf-erro");
      var nome = f.nome.value.trim(), fone = f.fone.value.trim();
      if (!nome || fone.replace(/\D/g, "").length < 10) { erro.hidden = false; (nome ? f.fone : f.nome).focus(); return; }
      erro.hidden = true;
      var d = function (k) { return form.getAttribute("data-" + k); };
      var linhas = [d("intro"), "", d("l-name") + ": " + nome];
      if (f.hotel.value.trim()) linhas.push(d("l-hotel") + ": " + f.hotel.value.trim());
      linhas.push(d("l-phone") + ": " + fone, d("l-subject") + ": " + f.assunto.value);
      if (f.msg.value.trim()) linhas.push("", f.msg.value.trim());
      var num = form.getAttribute("data-wa") || "";
      window.open("https://wa.me/" + num + "?text=" + encodeURIComponent(linhas.join("\n")), "_blank", "noopener");
    });
  }

  /* ---------- Consentimento de cookies ---------- */
  var box = document.getElementById("cookie");
  if (!box) return;
  var custom = document.getElementById("cookie-custom");
  var actions = box.querySelector(".cookie-actions");

  function stored() {
    try { return JSON.parse(localStorage.getItem("cookie-consent")); } catch (e) { return null; }
  }
  function save(a, m) {
    try { localStorage.setItem("cookie-consent", JSON.stringify({ analytics: a, marketing: m, date: new Date().toISOString() })); } catch (e) {}
    box.hidden = true;
  }
  function open() {
    var c = stored() || {};
    document.getElementById("ck-analytics").checked = !!c.analytics;
    document.getElementById("ck-marketing").checked = !!c.marketing;
    custom.hidden = true; actions.hidden = false; box.hidden = false;
  }

  box.addEventListener("click", function (e) {
    var t = e.target.closest("[data-cookie]");
    if (!t) return;
    var k = t.getAttribute("data-cookie");
    if (k === "all") save(true, true);
    else if (k === "none") save(false, false);
    else if (k === "custom") { custom.hidden = false; actions.hidden = true; }
    else if (k === "save") save(document.getElementById("ck-analytics").checked, document.getElementById("ck-marketing").checked);
  });
  document.querySelectorAll("[data-cookie-open]").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); open(); });
  });

  if (!stored()) open();
})();
