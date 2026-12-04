/* 拨云见日：离屏云纹 + 分层视差，仅开场期间绘制。可直接 file:// 打开。 */
(function () {
  'use strict';
  var root = document.documentElement;
  var layer = document.getElementById('opening');
  var canvas = document.getElementById('opening-clouds');
  var app = document.getElementById('app');
  var skip = document.getElementById('opening-skip');
  var replay = document.getElementById('opening-replay');
  if (!layer || !canvas || !app || !skip || !replay) return;
  var media = window.matchMedia('(prefers-reduced-motion: reduce)');
  var ctx = canvas.getContext('2d');
  var frame = 0, start = 0, running = false, token = 0;
  var width = 0, height = 0, dpr = 1;
  var DURATION = 6200;
  var clouds = [];
  var previousFocus = null;
  if (!ctx) {
    finish(false);
    return;
  }

  // 固定种子让重播的云层构图一致；所有纹理均在本地绘制。
  var seed = 94;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function clamp(n) { return Math.max(0, Math.min(1, n)); }
  function smooth(n) { n = clamp(n); return n * n * (3 - 2 * n); }
  var texture = document.createElement('canvas');
  texture.width = 512;
  texture.height = 256;
  var brush = texture.getContext('2d');
  for (var i = 0; i < 46; i++) {
    var x = 90 + random() * 332;
    var y = 72 + random() * 112;
    var radius = 30 + random() * 65;
    var fog = brush.createRadialGradient(x, y, 0, x, y, radius);
    fog.addColorStop(0, 'rgba(226, 232, 222, 0.38)');
    fog.addColorStop(0.45, 'rgba(209, 220, 211, 0.22)');
    fog.addColorStop(1, 'rgba(190, 210, 202, 0)');
    brush.fillStyle = fog;
    brush.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  }
  for (var row = 0; row < 5; row++) {
    for (var col = 0; col < 7; col++) {
      var nx = (col - 3) / 3;
      clouds.push({
        x: nx * 0.62 + (random() - 0.5) * 0.16,
        y: (row - 2) * 0.30 + (random() - 0.5) * 0.15,
        side: nx === 0 ? (row % 2 ? -1 : 1) : Math.sign(nx),
        depth: 0.65 + random() * 0.6,
        size: 0.55 + random() * 0.30,
        drift: random() * 6.28
      });
    }
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function finish(moveFocus) {
    token++;
    running = false;
    cancelAnimationFrame(frame);
    clearTimeout(window.openingSafetyTimer);
    root.classList.remove('opening-pending', 'opening-reveal');
    layer.hidden = true;
    app.inert = false;
    window.removeEventListener('resize', resize);
    document.dispatchEvent(new Event('pavilion-opening-complete'));
    if (moveFocus) {
      var target = document.querySelector('#view-detail.is-on [data-back-floor], #view-floors.is-on .floor-dots .is-on');
      if (!target) target = previousFocus && previousFocus !== document.body ? previousFocus : document.getElementById('home-enter');
      if (target && target.isConnected) target.focus({ preventScroll: true });
    }
    if (ctx) ctx.clearRect(0, 0, width, height);
  }

  function draw(now) {
    if (!running) return;
    if (!start) start = now;
    var time = now - start;
    var part = smooth((time - 700) / 4000);
    var clear = smooth((time - 1600) / 3400);
    var fade = 1 - smooth((time - 4200) / 2000);
    ctx.clearRect(0, 0, width, height);

    // 墨青浓雾先遮住园林，再让中央暖光逐渐透入。
    ctx.fillStyle = 'rgba(31, 47, 48,' + ((1 - clear) * 0.98) + ')';
    ctx.fillRect(0, 0, width, height);
    var glowX = width * 0.54, glowY = height * 0.30;
    var glowRadius = Math.max(width, height) * (0.36 + part * 0.4);
    var glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
    var light = Math.sin(clamp((time - 500) / 5300) * Math.PI) * 0.54;
    glow.addColorStop(0, 'rgba(255, 237, 180,' + light + ')');
    glow.addColorStop(0.32, 'rgba(246, 220, 162,' + light * 0.35 + ')');
    glow.addColorStop(1, 'rgba(246, 220, 162, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);

    // 疏密不同的光束，从云隙向下方展开，不使用闪烁或白屏。
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (var ray = 0; ray < 7; ray++) {
      ctx.fillStyle = 'rgba(255, 233, 176,' + light * 0.055 * fade + ')';
      ctx.beginPath();
      ctx.moveTo(glowX + ray * 9, -height * 0.2);
      ctx.lineTo(width * (0.08 + ray * 0.14), height * 1.2);
      ctx.lineTo(width * (0.15 + ray * 0.14), height * 1.2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    clouds.forEach(function (cloud) {
      var size = Math.max(width, height * 1.2) * cloud.size;
      var travel = part * width * 0.82 * cloud.depth;
      var x = width * (0.5 + cloud.x * 0.62) + cloud.side * travel;
      var y = height * (0.5 + cloud.y * 0.75) + Math.sin(time / 2000 + cloud.drift) * height * 0.025;
      y += cloud.y * part * height * 0.25;
      ctx.globalAlpha = (0.8 + cloud.depth * 0.12) * fade;
      ctx.drawImage(texture, x - size / 2, y - size / 4, size, size / 2);
    });
    ctx.globalAlpha = 1;

    if (time >= 2500) root.classList.add('opening-reveal');
    layer.style.setProperty('--opening-caption-opacity', String(1 - smooth((time - 1200) / 1100)));
    if (time >= DURATION) { finish(layer.contains(document.activeElement)); return; }
    frame = requestAnimationFrame(draw);
  }

  function play() {
    if (running) return;
    if (media.matches || !ctx) { finish(false); return; }
    previousFocus = document.activeElement;
    var current = ++token;
    running = true;
    start = 0;
    clearTimeout(window.openingSafetyTimer);
    window.openingSafetyTimer = setTimeout(function () { finish(false); }, 9500);
    root.classList.remove('opening-reveal');
    root.classList.add('opening-pending');
    layer.style.setProperty('--opening-caption-opacity', '1');
    layer.hidden = false;
    app.inert = true;
    resize();
    window.addEventListener('resize', resize);
    ctx.fillStyle = '#263738';
    ctx.fillRect(0, 0, width, height);
    // 字体与首页在幕布后就绪；离线或加载缓慢时最多等候 1.2 秒。
    var image = document.querySelector('#home-scene img');
    var title = document.querySelector('.home-plaque img');
    var ready = [document.fonts.load('32px "Zhi Mang Xing"')];
    [image, title].forEach(function (img) {
      if (img && img.decode) ready.push(img.decode().catch(function () {}));
    });
    Promise.race([
      Promise.all(ready).catch(function () {}),
      new Promise(function (resolve) { setTimeout(resolve, 1200); })
    ]).then(function () {
      if (running && current === token) frame = requestAnimationFrame(draw);
    });
  }

  skip.addEventListener('click', function () { finish(true); });
  replay.addEventListener('click', function () { play(); if (running) skip.focus({ preventScroll: true }); });
  document.addEventListener('keydown', function (event) {
    if (!running) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); finish(true); }
    if (event.key === 'Tab') { event.preventDefault(); skip.focus(); }
  }, true);
  window.addEventListener('hashchange', function () {
    if (running && location.hash && !/^#(?:home|cover)$/.test(location.hash)) finish(false);
  });
  media.addEventListener('change', function () { if (media.matches && running) finish(false); });
  if (root.classList.contains('opening-pending')) play();
})();
