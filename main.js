/* منطق سایت: زبان، رندر محتوا، آکاردئون، اسکرول */
(function () {
  "use strict";
  var C = window.CONTENT;
  var $ = function (s) { return document.querySelector(s); };
  var all = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "fa";

  // ارتباط با صحنه‌ی سه‌بعدی (scene.js)
  window.STATE = { pos: 0, rank: 0, dir: -1 };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  function num(i) { return (i + 1).toLocaleString(lang === "fa" ? "fa-IR" : "en-US"); }

  /* ---------- رندر ---------- */
  function render() {
    var t = C.text[lang];
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";
    window.STATE.dir = lang === "fa" ? -1 : 1;
    document.title = t.title;
    all("[data-t]").forEach(function (n) { n.textContent = t[n.getAttribute("data-t")]; });
    $("#langSwitch").textContent = lang === "fa" ? "EN" : "فا";

    $("#photo").src = C.photo;
    if (C.photo.indexOf("photo.svg") === -1) $(".portrait figcaption").textContent = "";
    all(".mascot").forEach(function (m) { m.src = C.mascot; });
    $("#email").textContent = C.email;

    var logos = $("#logos"); logos.textContent = "";
    C.logos.forEach(function (l) {
      var li = el("li");
      var box = el(l.url ? "a" : "span", l.img ? "filled" : "", l.img ? undefined : l[lang]);
      if (l.url) { box.href = l.url; box.target = "_blank"; box.rel = "noopener"; }
      if (l.img) { var im = el("img"); im.src = l.img; im.alt = l[lang]; box.appendChild(im); }
      li.appendChild(box); logos.appendChild(li);
    });

    var stack = $("#stack"); stack.textContent = "";
    C.sites.forEach(function (s, i) {
      var d = s[lang];
      var item = el("article", "item glass" + (i === 0 ? " open" : ""));
      var head = el("button", "item-head"); head.type = "button";
      head.setAttribute("aria-expanded", i === 0);
      head.append(el("b", "", d.name), el("span", "", d.tag), el("i"));
      var body = el("div", "item-body"), inner = el("div", "item-inner"), content = el("div", "item-content");
      var img = el("img"); img.src = s.image; img.alt = d.name; img.loading = "lazy";
      var side = el("div");
      side.appendChild(el("p", "", d.text));
      if (s.url) {
        var a = el("a", "", t.visit); a.href = s.url; a.target = "_blank"; a.rel = "noopener"; side.appendChild(a);
      } else side.appendChild(el("em", "", t.soon));
      var samples = el("div", "samples"), sm = s.samples || {};
      var order = ["landing", "category", "blog", "product"];
      var keys = order.concat(Object.keys(sm).filter(function (k) { return order.indexOf(k) < 0; }));
      keys.forEach(function (k) {
        var link = sm[k];
        if (!link) return;
        var b = el("a", "sample", (t.sample && t.sample[k]) || k);
        b.href = link; b.target = "_blank"; b.rel = "noopener";
        samples.appendChild(b);
      });
      side.appendChild(samples);
      var pc = el("div", "pc"), scr = el("div", "screen"); scr.appendChild(img); pc.appendChild(scr); content.append(pc, side); inner.appendChild(content); body.appendChild(inner);
      item.append(head, body); stack.appendChild(item);

      // موس: با هاور باز شود ، لمسی: با ضربه
      var mouse = false;
      item.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") openItem(item); });
      head.addEventListener("pointerdown", function (e) { mouse = e.pointerType === "mouse"; });
      head.addEventListener("click", function () {
        if (item.classList.contains("open")) closeItem(item); else openItem(item);
        mouse = false;
      });
      head.addEventListener("focus", function () { if (head.matches(":focus-visible")) openItem(item); });
    });

    var steps = $("#steps"), dots = $("#dots");
    steps.textContent = ""; dots.textContent = "";
    $("#track").style.setProperty("--n", C.steps.length);
    C.steps.forEach(function (s, i) {
      var d = s[lang];
      var card = el("article", "step glass");
      var img = el("img"); img.src = s.image; img.alt = d.title;
      var h = el("h3"); h.append(el("small", "", num(i)), el("span", "", d.title));
      card.append(img, h, el("p", "", d.text));
      steps.appendChild(card); dots.appendChild(el("i"));
    });

    var soc = $("#socials"); soc.textContent = "";
    C.socials.forEach(function (s) {
      var li = el("li"), n = el(s.url ? "a" : "span", "", s[lang]);
      if (s.url) { n.href = s.url; n.target = "_blank"; n.rel = "noopener"; }
      li.appendChild(n); soc.appendChild(li);
    });
    onScroll();
  }

  function openItem(item) {
    all(".item").forEach(function (o) {
      var on = o === item;
      o.classList.toggle("open", on);
      o.querySelector(".item-head").setAttribute("aria-expanded", on);
    });
  }
  function closeItem(item) {
    item.classList.remove("open");
    item.querySelector(".item-head").setAttribute("aria-expanded", false);
  }

  /* ---------- اسکرول ---------- */
  function smooth(a, b, x) { var t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  var ticking = false;
  function onScroll() {
    ticking = false;
    var vh = innerHeight, mid = scrollY + vh / 2;
    var pos = 0;
    ["#sites", "#track", "#contact"].forEach(function (id) {
      var top = $(id).getBoundingClientRect().top + scrollY;
      pos += smooth(top - vh * 0.4, top + vh * 0.45, mid);
    });
    window.STATE.pos = pos;

    var track = $("#track"), r = track.getBoundingClientRect();
    var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - vh)));
    var n = C.steps.length, active = Math.min(n - 1, Math.floor(p * n));
    all(".step").forEach(function (s, i) { s.classList.toggle("active", i === active); });
    all(".dots i").forEach(function (s, i) { s.classList.toggle("active", i === active); });
    window.STATE.rank = n > 1 ? active / (n - 1) : 1;

    // کارت‌های آکاردئون هنگام ورود کمی از عمق می‌آیند
    if (!calm) all(".item").forEach(function (it) {
      var top = it.getBoundingClientRect().top;
      var k = smooth(vh * 1.05, vh * 0.72, top);
      it.style.setProperty("--lift", (1 - k) * 40 + "px");
      it.style.setProperty("--lean", (1 - k) * -18 + "deg");
    });
  }
  addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);

  /* ---------- کج‌شدن کارت‌ها با موس ---------- */
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || calm) return;
    var g = e.target.closest ? e.target.closest(".glass, .tilt") : null;
    if (!g) return;
    var r = g.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    g.style.setProperty("--mx", x * 100 + "%");
    g.style.setProperty("--my", y * 100 + "%");
    if (g.classList.contains("tilt")) {
      g.style.setProperty("--ry", (x - 0.5) * 9 + "deg");
      g.style.setProperty("--rx", (0.5 - y) * 9 + "deg");
    }
  });
  all(".tilt").forEach(function (g) {
    g.addEventListener("pointerleave", function () { g.style.setProperty("--rx", "0deg"); g.style.setProperty("--ry", "0deg"); });
  });

  /* ---------- زبان و صفحه‌ی ورود ---------- */
  var gate = $("#gate"), counter = $("#counter");
  function save(v) { try { sessionStorage.setItem("lang", v); } catch (e) { } }
  function load() { try { return sessionStorage.getItem("lang"); } catch (e) { return null; } }
  function enter(v) {
    lang = v; save(v); render();
    gate.classList.add("done");
    document.body.classList.remove("locked");
  }
  all(".choice").forEach(function (b) { b.addEventListener("click", function () { enter(b.dataset.lang); }); });
  $("#langSwitch").addEventListener("click", function () { lang = lang === "fa" ? "en" : "fa"; save(lang); render(); });

  $("#copy").addEventListener("click", function () {
    var b = this;
    function done() { b.textContent = C.text[lang].copied; setTimeout(function () { b.textContent = C.text[lang].copy; }, 1800); }
    function select() { var r = document.createRange(); r.selectNodeContents($("#email")); var s = getSelection(); s.removeAllRanges(); s.addRange(r); }
    if (navigator.clipboard) navigator.clipboard.writeText(C.email).then(done, select); else select();
  });

  var saved = load();
  render();
  if (saved && C.text[saved]) enter(saved);
  else {
    var start = performance.now(), DURATION = calm ? 0 : 1400;
    (function count(now) {
      var k = DURATION ? Math.min(1, ((now || start) - start) / DURATION) : 1;
      counter.textContent = String(Math.round(k * k * (3 - 2 * k) * 100)).padStart(3, "0");
      if (k < 1) requestAnimationFrame(count);
      else setTimeout(function () { gate.classList.add("ready"); }, 150);
    })();
  }
})();
