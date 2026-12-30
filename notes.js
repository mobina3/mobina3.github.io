/* کارت‌های دفتری بخش «روش کار»
   متن‌ها و لوگوها را فقط همین بالا عوض کن.
   - برای کارت جدید، یک بلوک { } را کپی کن.
   - داخل متن علامت " نگذار. برای رفتن به خط بعد بنویس \n           */
(function () {
  "use strict";

  var NOTES = [
    { logo: "assets/tools/search-console.png",
      fa: { title: "سرچ کنسول", text: "کلمه‌هایی رو پیدا می‌کنم که نزدیک صفحه‌ی اولن و همون صفحه‌ها رو بهتر می‌کنم." },
      en: { title: "Search Console", text: "I find keywords close to page one and improve those pages." } },

    { logo: "assets/tools/analytics.png",
      fa: { title: "گوگل آنالیتیکس", text: "می‌بینم مخاطب کجا می‌مونه و کجا صفحه رو می‌بنده." },
      en: { title: "Google Analytics", text: "I check where readers stay and where they leave." } },

    { logo: "assets/tools/keyword.png",
      fa: { title: "تحقیق کلمه‌ی کلیدی", text: "قبل از نوشتن، نیاز و هدف جست‌وجوی مخاطب رو پیدا می‌کنم." },
      en: { title: "Keyword research", text: "Before writing, I work out what the reader is searching for." } },

    { logo: "assets/tools/wordpress.png",
      fa: { title: "وردپرس", text: "مقاله رو با تیتربندی، لینک داخلی و توضیحات متا منتشر می‌کنم." },
      en: { title: "WordPress", text: "I publish with clear headings, internal links and meta tags." } }
  ];

  var SPEED = 30;   // سرعت تایپ: عدد کمتر = تندتر

  var pin = document.querySelector("#track .pin");
  var track = document.getElementById("track");
  if (!pin || !track) return;

  var box = document.createElement("div");
  box.className = "notes";
  var small = matchMedia("(max-width: 860px)");
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var touch = matchMedia("(hover: none)").matches;
  var cards = [], seen = null;

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  function write(card) {
    if (card.started) return;
    card.started = true;
    var chars = Array.from(card.text), i = calm ? chars.length : 0;
    (function step() {
      card.done.textContent = chars.slice(0, i).join("");
      card.rest.textContent = chars.slice(i).join("");
      if (i++ < chars.length) card.timer = setTimeout(step, SPEED);
    })();
  }

  function activate(card) {
    cards.forEach(function (c) { c.node.classList.toggle("on", c === card); });
    write(card);
  }

  function build() {
    var lang = document.documentElement.lang === "en" ? "en" : "fa";
    cards.forEach(function (c) { clearTimeout(c.timer); });
    cards = []; box.textContent = "";
    if (seen) seen.disconnect();

    NOTES.forEach(function (d) {
      var t = d[lang];
      var node = el("article", "note"); node.tabIndex = 0;
      node.setAttribute("aria-label", t.title + ": " + t.text);

      var head = el("div", "note-head");
      var logo = el("span", "note-logo", Array.from(t.title)[0]);
      if (d.logo) {
        var img = el("img"); img.alt = "";
        img.onerror = function () { this.remove(); };
        img.src = d.logo; logo.appendChild(img);
      }
      head.append(logo, el("b", "", t.title));

      var p = el("p"), done = el("span"), rest = el("span", "rest", t.text);
      p.append(done, rest);
      node.append(head, p);
      box.appendChild(node);

      var card = { node: node, done: done, rest: rest, text: t.text };
      node.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") activate(card); });
      node.addEventListener("click", function () { activate(card); });
      node.addEventListener("focus", function () { activate(card); });
      cards.push(card);
    });

    /* وقتی کارت‌ها دیده شدند: اولی نوشته می‌شود (در موبایل همه، یکی‌یکی) */
    seen = new IntersectionObserver(function (list) {
      list.forEach(function (x) {
        if (!x.isIntersecting) return;
        cards.forEach(function (c, i) {
          if (c.node !== x.target) return;
          if (touch) write(c);
          if (i === 0 && !box.querySelector(".on")) activate(c);
        });
        seen.unobserve(x.target);
      });
    }, { threshold: 0.8 });
    cards.forEach(function (c) { seen.observe(c.node); });
    fit();
  }

  /* اگر متن‌ها بلند شدند، ستون کمی کوچک می‌شود تا در صفحه جا شود */
  function fit() {
    var k = 1;
    if (!small.matches && box.offsetHeight) k = Math.min(1, (innerHeight - 160) / box.offsetHeight);
    box.style.scale = k;
  }

  function place() {
    if (small.matches) track.after(box); else pin.appendChild(box);
    fit();
  }

  place();
  build();
  small.addEventListener("change", place);
  addEventListener("resize", fit);
  document.fonts.ready.then(fit);
  new MutationObserver(build).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
})();
