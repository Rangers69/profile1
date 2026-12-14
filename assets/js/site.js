(function () {
  "use strict";

  /* ---------- Settings ---------- */
  // Nomor tujuan form WhatsApp (format internasional tanpa "+").
  // Catatan: ini nomor dari script lama; nomor yang tampil di halaman adalah +62 838 7378 7974.
  var WHATSAPP_NUMBER = "6287821875990";

  /* ---------- Year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Barcode (decorative, drawn from the label code) ---------- */
  var svg = document.getElementById("barcode");
  if (svg) {
    var code = "AW-0597-JKT-AHMADWIDODO";
    var x = 0, bars = "";
    for (var i = 0; x < 240; i++) {
      var c = code.charCodeAt(i % code.length);
      var w = (c % 3) + 1;          // bar width 1–3
      var gap = ((c >> 2) % 3) + 1; // gap width 1–3
      if (x + w > 240) break;
      bars += '<rect x="' + x + '" y="0" width="' + w + '" height="48"/>';
      x += w + gap;
    }
    svg.innerHTML = bars;
  }

  /* ---------- Mobile nav ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector("i").className = open ? "bx bx-x" : "bx bx-menu";
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a") && nav.classList.contains("is-open")) toggle.click();
    });
  }

  /* ---------- Active nav link while scrolling ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  if ("IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          links.forEach(function (a) { a.classList.remove("is-active"); });
          byId[en.target.id].classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ---------- Lightbox galleries ---------- */
  var galleries = {
    sekud: [
      ["assets/img/portfolio/web1.JPG", "SEKUD — screen 1"],
      ["assets/img/portfolio/web2.JPG", "SEKUD — screen 2"],
      ["assets/img/portfolio/web3.JPG", "SEKUD — screen 3"]
    ],
    library: [
      ["assets/img/portfolio/library1.png", "Library — screen 1"],
      ["assets/img/portfolio/library2.png", "Library — screen 2"]
    ],
    shayna: [
      ["assets/img/portfolio/web4.jpeg", "Shayna — screen 1"],
      ["assets/img/portfolio/web5.jpeg", "Shayna — screen 2"],
      ["assets/img/portfolio/web6.jpeg", "Shayna — screen 3"]
    ],
    kulineran: [
      ["assets/img/portfolio/kuliner1.jpeg", "Kulineran — screen 1"],
      ["assets/img/portfolio/kuliner2.jpeg", "Kulineran — screen 2"],
      ["assets/img/portfolio/kuliner3.jpeg", "Kulineran — screen 3"]
    ],
    certs: [
      ["assets/img/portfolio/html5.jpg", "Microsoft Technology Associate: HTML5 Application Development Fundamentals"],
      ["assets/img/portfolio/database.jpg", "Microsoft Technology Associate: Database Administration Fundamentals"],
      ["assets/img/portfolio/javascript.jpg", "CodePolitan: JavaScript"],
      ["assets/img/portfolio/serti1.JPG", "CodePolitan: jQuery"],
      ["assets/img/portfolio/OOP.jpg", "CodePolitan: OOP PHP"],
      ["assets/img/portfolio/Php-to-db.jpg", "CodePolitan: PHP to MySQL"],
      ["assets/img/portfolio/ci.jpg", "CodePolitan: CodeIgniter"]
    ]
  };

  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-caption");
  var current = null, index = 0, opener = null;

  function show() {
    var item = galleries[current][index];
    lbImg.src = item[0];
    lbImg.alt = item[1];
    lbCap.textContent = item[1] + "  (" + (index + 1) + " / " + galleries[current].length + ")";
  }
  function open(name, i, btn) {
    current = name; index = i || 0; opener = btn;
    show();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    lb.querySelector(".lb-close").focus();
  }
  function close() {
    lb.hidden = true;
    document.body.style.overflow = "";
    if (opener) opener.focus();
  }
  function step(d) {
    var n = galleries[current].length;
    index = (index + d + n) % n;
    show();
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-gallery]");
    if (btn) open(btn.getAttribute("data-gallery"), parseInt(btn.getAttribute("data-index") || "0", 10), btn);
  });
  if (lb) {
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { step(-1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { step(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    });
  }

  /* ---------- Contact form → WhatsApp ---------- */
  var form = document.getElementById("wa-form");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var missing = [];
      ["name", "email", "message"].forEach(function (k) {
        var bad = !f[k].value.trim() || (k === "email" && !f[k].checkValidity());
        f[k].setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad) missing.push(k);
      });
      if (missing.length) {
        status.className = "form-status is-error";
        status.textContent = "Please fill in your name, a valid email and a message.";
        f[missing[0]].focus();
        return;
      }
      var text =
        "Halo Ahmad Widodo, saya ingin berdiskusi dengan anda :)\n\n" +
        "*Name*: " + f.name.value.trim() + "\n" +
        "*Email*: " + f.email.value.trim() + "\n" +
        "*Subject*: " + f.subject.value.trim() + "\n" +
        "*Message*: " + f.message.value.trim();
      window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
      status.className = "form-status is-ok";
      status.textContent = "WhatsApp opened in a new tab with your message.";
    });
  }
})();
