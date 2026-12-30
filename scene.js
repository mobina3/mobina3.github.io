/* صحنه‌ی سه‌بعدی: گوی مایع مشکی، حلقه‌ها و «برگه‌های مقاله»
   با اسکرول جابه‌جا می‌شوند؛ در بخش روش کار، برگه‌ی نارنجی تا رتبه‌ی ۱ بالا می‌رود. */
(function () {
  "use strict";
  var THREE = window.THREE, canvas = document.getElementById("scene");
  if (!THREE) return;

  var SETTINGS = {
    liquid: 0.2,      // میزان موج گوی
    speed: 0.22,      // سرعت حرکت
    slabs: 7,         // تعداد برگه‌ها
    orange: 0xff6a00
  };

  var renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); }
  catch (e) { canvas.remove(); return; }   // بدون WebGL فقط پس‌زمینه‌ی CSS می‌ماند

  var small = matchMedia("(max-width: 860px)").matches;
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, small ? 1.4 : 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.z = 12;

  /* نورهای استودیویی برای بازتاب براق */
  (function env() {
    var room = new THREE.Scene();
    room.background = new THREE.Color(0x010102);
    function panel(color, power, w, h, x, y, z) {
      var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide }));
      m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m);
    }
    panel(0xffffff, 7, 9, 1.4, 0, 7, 3);       // بالا
    panel(0xffffff, 3.5, 1.2, 9, -8, 1, 2);    // چپ
    panel(0xbfd0ff, 1.6, 3, 7, 8, -1, -2);     // راست
    panel(SETTINGS.orange, 5, 7, 1.6, 4, -6, 1); // لبه‌ی نارنجی
    panel(0xffffff, 1.2, 5, 3, 1, 2, 9);       // روبه‌رو
    panel(0x8a8f9c, 0.55, 12, 5, -5, 4, -7);   // نور نرم پشت
    panel(0x6d707c, 0.5, 10, 4, 6, 3, 6);
    panel(0xffffff, 2.4, 0.5, 8, -4, 0, 7);
    panel(0xffffff, 2.0, 0.35, 8, 5, 2, 6);
    panel(0x55586a, 0.6, 14, 3, 0, -6, -5);
    var pm = new THREE.PMREMGenerator(renderer);
    scene.environment = pm.fromScene(room, 0.015).texture;
    pm.dispose();
  })();

  var key = new THREE.DirectionalLight(0xffffff, 1.4); key.position.set(-4, 5, 6); scene.add(key);
  var rim = new THREE.PointLight(SETTINGS.orange, 30, 20); rim.position.set(4, -3, 2); scene.add(rim);

  /* گوی مایع */
  var uniforms = { uTime: { value: 0 }, uAmp: { value: SETTINGS.liquid } };
  var coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x3a3a44, metalness: 1, roughness: 0.09, clearcoat: 1, clearcoatRoughness: 0.04,
    iridescence: 0.35, iridescenceIOR: 1.35, envMapIntensity: 1.5
  });
  coreMat.onBeforeCompile = function (s) {
    s.uniforms.uTime = uniforms.uTime; s.uniforms.uAmp = uniforms.uAmp;
    var noise = [
      "uniform float uTime; uniform float uAmp;",
      "float h(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7))) * 43758.5453); }",
      "float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.);",
      " return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x), mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),",
      "  mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x), mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z); }",
      "vec3 disp(vec3 p){ vec3 d=normalize(p);",
      " float n = vn(d*1.6 + vec3(uTime, uTime*.7, 0.)) - .5 + (vn(d*2.6 - vec3(0., uTime, uTime*.5)) - .5)*.35;",
      " return d * (length(p) + n * uAmp * 2.0); }"
    ].join("\n");
    s.vertexShader = noise + "\n" + s.vertexShader
      .replace("#include <beginnormal_vertex>", [
        "vec3 d0 = normalize(position); float R = length(position);",
        "vec3 tg = normalize(cross(d0, abs(d0.y) < .99 ? vec3(0,1,0) : vec3(1,0,0)));",
        "vec3 bt = cross(d0, tg);",
        "vec3 p0 = disp(position);",
        "vec3 p1 = disp(normalize(d0 + tg*.012)*R);",
        "vec3 p2 = disp(normalize(d0 + bt*.012)*R);",
        "vec3 objectNormal = normalize(cross(p1 - p0, p2 - p0));"
      ].join("\n"))
      .replace("#include <begin_vertex>", "vec3 transformed = p0;");
  };
  var core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, small ? 36 : 64), coreMat);
  scene.add(core);

  /* حلقه‌ها */
  var rings = new THREE.Group(); scene.add(rings);
  var chrome = new THREE.MeshPhysicalMaterial({ color: 0xbfc0c8, metalness: 1, roughness: 0.1, envMapIntensity: 1.2 });
  var glow = new THREE.MeshStandardMaterial({ color: 0x331400, emissive: SETTINGS.orange, emissiveIntensity: 1.6 });
  var r1 = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.035, 20, 220), chrome);
  var r2 = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.012, 12, 220), glow);
  r1.rotation.x = 1.25; r2.rotation.set(1.75, 0.45, 0);
  rings.add(r1, r2);

  /* برگه‌های شیشه‌ای مقاله */
  function rounded(w, h, r) {
    var s = new THREE.Shape(), x = -w / 2, y = -h / 2;
    s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
    return s;
  }
  var slabGeo = new THREE.ExtrudeGeometry(rounded(2.5, 0.72, 0.2),
    { depth: 0.08, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 4, curveSegments: 12 });
  slabGeo.center();
  function lineGeo(w) { return new THREE.ShapeGeometry(rounded(w, 0.07, 0.035)); }

  var slabs = [];
  for (var i = 0; i < SETTINGS.slabs; i++) {
    var hero = i === SETTINGS.slabs - 1;     // برگه‌ی نارنجی = مطلب تو
    var g = new THREE.Group();
    var mat = new THREE.MeshPhysicalMaterial({
      color: hero ? 0x202026 : 0x2b2c33, metalness: 0.75, roughness: 0.14, clearcoat: 1,
      transparent: true, opacity: hero ? 0.92 : 0.7, envMapIntensity: 1.5,
      emissive: hero ? SETTINGS.orange : 0x000000, emissiveIntensity: hero ? 0.05 : 0
    });
    g.add(new THREE.Mesh(slabGeo, mat));
    if (hero) {
      var rimShape = rounded(2.62, 0.84, 0.25);
      rimShape.holes.push(rounded(2.56, 0.78, 0.22));
      var rimLine = new THREE.Mesh(new THREE.ShapeGeometry(rimShape, 16),
        new THREE.MeshBasicMaterial({ color: SETTINGS.orange, toneMapped: false }));
      rimLine.position.z = 0.09; g.add(rimLine);
    }
    var ink = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: hero ? 0.95 : 0.3 });
    [[1.3 - (i % 2) * 0.25, 0.13], [1.85 - (i % 3) * 0.18, -0.11]].forEach(function (l) {
      var line = new THREE.Mesh(lineGeo(l[0]), ink);
      line.position.set(-1.0 + l[0] / 2, l[1], 0.085);
      g.add(line);
    });
    scene.add(g); slabs.push(g);
  }

  /* اندازه‌ی صفحه */
  var W = 10, H = 7.5, portraitMode = false, lastW = 0;
  function resize() {
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (w === lastW && Math.abs(h - canvas.height / renderer.getPixelRatio()) < 90) return;
    lastW = w;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    H = 2 * camera.position.z * Math.tan(camera.fov * Math.PI / 360);
    W = H * camera.aspect;
    portraitMode = w <= 860;
  }
  addEventListener("resize", resize); resize();

  /* چیدمان گوی و برگه‌ها برای هر بخش: x و y به نسبت صفحه */
  function coreTarget(k, d, p) {
    // هر ردیف: [x, y, اندازه] برای: صفحه‌ی اول، سایت‌ها، روش کار، تماس
    if (p) return [[0, 0.22, 1.0], [-0.52, 0.37, 0.5], [0.6, 0.4, 0.001], [0, 0.25, 0.48]][k];
    return [[-0.21 * d, 0.0, 1.45], [-0.49 * d, 0.1, 0.9], [0.25 * d, -0.01, 0.001], [0, 0.29, 0.56]][k];
  }
  function slabTarget(k, i, n, t, d, p, rank) {
    var a = i / n * Math.PI * 2;
    if (k === 0) {          // اطراف صفحه
      var spots = [[-0.45, 0.33], [-0.05, 0.40], [0.46, -0.30], [-0.47, -0.34], [0.04, -0.43], [0.47, 0.37], [0.02, 0.30]];
      var s = spots[i % spots.length];
      return { x: s[0] * d * W, y: s[1] * H + Math.sin(t + i) * 0.14, z: -2.2 - (i % 3), s: p ? 0.32 : 0.55, rx: 0.3 * Math.sin(a), ry: 0.6 * Math.cos(a + t * 0.2), rz: 0.2 * Math.sin(a) };
    }
    if (k === 1) {          // دو طرف لیست
      var side = i % 2 ? 1 : -1;
      return { x: side * (0.45 + (i % 3) * 0.03) * W, y: (0.42 - i / n) * H + Math.sin(t * 0.8 + i) * 0.2, z: -1.5 - (i % 3), s: p ? 0.3 : 0.62, rx: 0.2, ry: -side * 0.75, rz: side * 0.12 };
    }
    if (k === 2) {          // ستون نتایج جستجو
      return { x: 0, y: H, z: -3, s: 0.001, rx: 0, ry: 0, rz: 0 };
      var hero = i === n - 1;
      var shown = 5, slot;
      var from = 4, heroSlot = from * (1 - rank);
      if (hero) slot = heroSlot;
      else { slot = i; if (i >= heroSlot - 0.5) slot += 1; }
      var hidden = slot > shown - 0.5;
      var gap = p ? 0.5 : 0.92;
      var cx = p ? 0 : 0.25 * d * W;
      var cy = p ? H * 0.35 : 1.85;
      return { x: cx + (hero ? 0.12 * -d : 0), y: cy - slot * gap, z: hero ? 0.55 : -0.2, s: (p ? 0.58 : 1.12) * (hidden ? 0.001 : hero ? 1.12 : 1), rx: 0.04, ry: -0.3 * d + Math.sin(t * 0.6 + i * 0.5) * 0.05, rz: 0 };
    }
    return { x: Math.cos(a + t * 0.18) * Math.min(W * 0.42, 6), y: Math.sin(a + t * 0.18) * H * 0.38, z: -4 + Math.sin(a + t * 0.18), s: p ? 0.34 : 0.55, rx: 0.2, ry: Math.cos(a) * 0.5, rz: a * 0.1 };
  }

  var mouse = { x: 0, y: 0 };
  addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    mouse.x = e.clientX / innerWidth - 0.5; mouse.y = e.clientY / innerHeight - 0.5;
  });

  var pos = 0, rank = 0, dir = null, mx = 0, my = 0, time = 0, last = performance.now(), first = true;
  function lerp(a, b, t) { return a + (b - a) * t; }

  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    var S = window.STATE;
    var ease = first || calm ? 1 : 1 - Math.pow(0.002, dt);
    if (!calm) time += dt;
    resize();
    pos = lerp(pos, S.pos, ease); rank = lerp(rank, S.rank, ease);
    dir = dir === null ? S.dir : lerp(dir, S.dir, ease);
    mx = lerp(mx, mouse.x, ease); my = lerp(my, mouse.y, ease);

    var a = Math.min(3, Math.max(0, Math.floor(pos))), b = Math.min(3, a + 1), f = Math.min(1, Math.max(0, pos - a));
    var ca = coreTarget(a, dir, portraitMode), cb = coreTarget(b, dir, portraitMode);
    core.position.set(lerp(ca[0], cb[0], f) * W + mx * 0.4, lerp(ca[1], cb[1], f) * H - my * 0.3, -0.6);
    var cs = lerp(ca[2], cb[2], f) * (portraitMode ? 0.8 : 1);
    core.scale.setScalar(cs);
    uniforms.uTime.value = time * SETTINGS.speed * 2 + pos * 1.3;
    core.rotation.y = time * 0.12 + pos * 1.6 + mx * 0.8;
    core.rotation.x = my * 0.6;

    rings.position.copy(core.position);
    rings.scale.setScalar(cs);
    rings.rotation.set(my * 0.5 + pos * 0.5, mx * 0.7 + time * 0.1, pos * 0.35);
    r2.rotation.z = time * 0.3;

    for (var i = 0; i < slabs.length; i++) {
      var A = slabTarget(a, i, slabs.length, time, dir, portraitMode, rank);
      var B = slabTarget(b, i, slabs.length, time, dir, portraitMode, rank);
      var g = slabs[i];
      g.position.set(lerp(A.x, B.x, f) + mx * 0.25, lerp(A.y, B.y, f) - my * 0.2, lerp(A.z, B.z, f));
      g.rotation.set(lerp(A.rx, B.rx, f) + my * 0.2, lerp(A.ry, B.ry, f) + mx * 0.3, lerp(A.rz, B.rz, f));
      g.scale.setScalar(lerp(A.s, B.s, f));
    }
    renderer.render(scene, camera);
    first = false;
  }

  var id = null;
  function loop(now) { frame(now); id = requestAnimationFrame(loop); }
  function run() { if (id === null) { last = performance.now(); id = requestAnimationFrame(loop); } }
  function stop() { cancelAnimationFrame(id); id = null; }
  document.addEventListener("visibilitychange", function () { document.hidden ? stop() : run(); });
  canvas.addEventListener("webglcontextlost", function (e) { e.preventDefault(); stop(); });
  run();
})();
