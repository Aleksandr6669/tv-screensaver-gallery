(function () {
  function rand(seed) {
    const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  const particles = Array.from({ length: 180 }, (_, i) => ({
    x: rand(i + 1),
    y: rand(i + 200),
    vx: (rand(i + 400) - 0.5) * 0.04,
    vy: 0.015 + rand(i + 600) * 0.035,
    size: 0.45 + rand(i + 800) * 1.0,
    phase: rand(i + 1000) * Math.PI * 2,
    hueShift: rand(i + 1200)
  }));

  // Natural dark frames + borderless mode
  function drawFrameAndMat(c, w, h, frameMode) {
    if (frameMode === "none") return;

    const minDim = Math.min(w, h);
    if (frameMode === "ebony") {
      // Sleek matte black gallery frame without wide mat
      const frameW = Math.max(6, Math.round(minDim * 0.032));
      c.fillStyle = "#141416";
      c.fillRect(0, 0, w, frameW);
      c.fillRect(0, h - frameW, w, frameW);
      c.fillRect(0, 0, frameW, h);
      c.fillRect(w - frameW, 0, frameW, h);

      // Subtle beveled edge
      c.strokeStyle = "rgba(255, 255, 255, 0.07)";
      c.lineWidth = 1.5;
      c.strokeRect(frameW, frameW, w - frameW * 2, h - frameW * 2);

      c.strokeStyle = "rgba(0, 0, 0, 0.7)";
      c.lineWidth = Math.max(2, minDim * 0.004);
      c.strokeRect(frameW + 2, frameW + 2, w - (frameW + 2) * 2, h - (frameW + 2) * 2);
      return;
    }

    // Default: "walnut" — natural dark walnut wood + deep charcoal mat
    const frameW = Math.max(8, Math.round(minDim * 0.038));
    const matW = Math.max(6, Math.round(minDim * 0.03));
    const total = frameW + matW;

    // Deep charcoal/espresso passe-partout (dark, non-distracting)
    c.fillStyle = "#191715";
    c.fillRect(frameW, frameW, w - frameW * 2, matW);
    c.fillRect(frameW, h - frameW - matW, w - frameW * 2, matW);
    c.fillRect(frameW, frameW, matW, h - frameW * 2);
    c.fillRect(w - frameW - matW, frameW, matW, h - frameW * 2);

    // Subtle dark bronze inner fillet
    c.strokeStyle = "#3a2d1f";
    c.lineWidth = Math.max(1.5, minDim * 0.003);
    c.strokeRect(frameW, frameW, w - frameW * 2, h - frameW * 2);

    // Inner bevel shadow onto canvas
    c.strokeStyle = "rgba(0, 0, 0, 0.65)";
    c.lineWidth = Math.max(2, minDim * 0.005);
    c.strokeRect(total - 1, total - 1, w - total * 2 + 2, h - total * 2 + 2);

    // Mitered dark walnut wood bars
    const gTop = c.createLinearGradient(0, 0, 0, frameW);
    gTop.addColorStop(0, "#1c120c");
    gTop.addColorStop(0.22, "#462f20");
    gTop.addColorStop(0.55, "#322015");
    gTop.addColorStop(0.9, "#24160e");
    gTop.addColorStop(1, "#120b07");
    c.fillStyle = gTop;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w - frameW, frameW); c.lineTo(frameW, frameW);
    c.closePath(); c.fill();

    const gBot = c.createLinearGradient(0, h - frameW, 0, h);
    gBot.addColorStop(0, "#140c07");
    gBot.addColorStop(0.25, "#2d1d13");
    gBot.addColorStop(0.65, "#3b2619");
    gBot.addColorStop(1, "#180f0a");
    c.fillStyle = gBot;
    c.beginPath();
    c.moveTo(frameW, h - frameW); c.lineTo(w - frameW, h - frameW); c.lineTo(w, h); c.lineTo(0, h);
    c.closePath(); c.fill();

    const gLeft = c.createLinearGradient(0, 0, frameW, 0);
    gLeft.addColorStop(0, "#1a100a");
    gLeft.addColorStop(0.25, "#422c1e");
    gLeft.addColorStop(0.65, "#2f1e14");
    gLeft.addColorStop(1, "#140c07");
    c.fillStyle = gLeft;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(frameW, frameW); c.lineTo(frameW, h - frameW); c.lineTo(0, h);
    c.closePath(); c.fill();

    const gRight = c.createLinearGradient(w - frameW, 0, w, 0);
    gRight.addColorStop(0, "#140c07");
    gRight.addColorStop(0.25, "#2b1b11");
    gRight.addColorStop(0.6, "#3a2518");
    gRight.addColorStop(1, "#170e09");
    c.fillStyle = gRight;
    c.beginPath();
    c.moveTo(w - frameW, frameW); c.lineTo(w, 0); c.lineTo(w, h); c.lineTo(w - frameW, h - frameW);
    c.closePath(); c.fill();

    // Subtle wood grain lines
    c.save();
    c.strokeStyle = "rgba(18, 10, 5, 0.28)";
    c.lineWidth = 1;
    for (let g = 1; g <= 3; g++) {
      const o = (frameW / 4) * g;
      c.strokeRect(o, o, w - o * 2, h - o * 2);
    }
    c.restore();

    // Mitered corner seams
    c.strokeStyle = "rgba(0, 0, 0, 0.6)";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(frameW, frameW);
    c.moveTo(w, 0); c.lineTo(w - frameW, frameW);
    c.moveTo(0, h); c.lineTo(frameW, h - frameW);
    c.moveTo(w, h); c.lineTo(w - frameW, h - frameW);
    c.stroke();
  }

  // 1. Starry Sea
  function drawStarrySea(c, w, h, t) {
    const horizon = h * 0.62;
    const sky = c.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#081229");
    sky.addColorStop(0.55, "#152b54");
    sky.addColorStop(1, "#264878");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, horizon + 2);

    c.save();
    for (let i = 0; i < 48; i++) {
      const sx = ((rand(i * 3) * 1.2 - 0.1) * w + Math.sin(t * 0.15 + i) * 20);
      const sy = rand(i * 5 + 1) * horizon * 0.85;
      const r = (0.02 + rand(i * 7) * 0.045) * Math.min(w, h);
      const angle = t * 0.2 + i;
      c.strokeStyle = i % 3 === 0 ? "rgba(116, 165, 224, 0.14)" : "rgba(246, 214, 120, 0.08)";
      c.lineWidth = Math.max(1.5, Math.min(w, h) * 0.0045);
      c.lineCap = "round";
      c.beginPath();
      c.arc(sx, sy, r, angle, angle + 1.8);
      c.stroke();
    }
    c.restore();

    const mx = w * 0.72;
    const my = h * 0.24;
    const haloR = Math.min(w, h) * 0.24;
    const halo = c.createRadialGradient(mx, my, 4, mx, my, haloR);
    halo.addColorStop(0, "rgba(255, 245, 190, 0.95)");
    halo.addColorStop(0.25, "rgba(248, 210, 110, 0.4)");
    halo.addColorStop(0.6, "rgba(100, 150, 215, 0.14)");
    halo.addColorStop(1, "rgba(20, 40, 80, 0)");
    c.fillStyle = halo;
    c.beginPath();
    c.arc(mx, my, haloR, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "#fff7d6";
    c.beginPath();
    c.arc(mx, my, Math.min(w, h) * 0.048, 0, Math.PI * 2);
    c.fill();

    for (let i = 0; i < 75; i++) {
      const sx = rand(i + 11) * w;
      const sy = rand(i + 77) * (horizon * 0.86);
      const pulse = 0.45 + 0.55 * Math.sin(t * (1.2 + rand(i) * 2) + i * 3);
      const sr = Math.max(0.8, (0.0015 + rand(i + 30) * 0.0025) * Math.min(w, h) * (0.8 + pulse * 0.4));
      c.fillStyle = `rgba(255, 244, 196, ${0.35 + pulse * 0.65})`;
      c.beginPath();
      c.arc(sx, sy, sr, 0, Math.PI * 2);
      c.fill();
    }

    c.fillStyle = "#0b1526";
    c.beginPath();
    c.moveTo(0, horizon);
    c.quadraticCurveTo(w * 0.18, horizon - h * 0.09, w * 0.42, horizon);
    c.lineTo(0, horizon);
    c.fill();

    const sea = c.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, "#102342");
    sea.addColorStop(0.5, "#0a172e");
    sea.addColorStop(1, "#050c1a");
    c.fillStyle = sea;
    c.fillRect(0, horizon, w, h - horizon);

    for (let row = 0; row < 30; row++) {
      const p = row / 30;
      const y = horizon + p * (h - horizon);
      const waveOffset = Math.sin(t * 1.4 + row * 0.7) * (0.006 + p * 0.018) * w;
      const reflectW = (0.018 + p * 0.085) * w * (0.7 + 0.3 * Math.sin(t * 2 + row));
      c.fillStyle = `rgba(255, 228, 145, ${0.42 - p * 0.25})`;
      c.fillRect(mx - reflectW * 0.5 + waveOffset, y, reflectW, Math.max(1.5, h * (0.002 + p * 0.003)));

      c.strokeStyle = `rgba(110, 165, 225, ${0.18 - p * 0.08})`;
      c.lineWidth = Math.max(1, h * (0.002 + p * 0.002));
      c.beginPath();
      c.moveTo(0, y);
      for (let x = 0; x <= w; x += Math.max(16, w / 40)) {
        c.lineTo(x, y + Math.sin(x * 0.015 + t * 1.2 + row) * (1.5 + p * 4));
      }
      c.stroke();
    }

    c.fillStyle = "#060b14";
    c.beginPath();
    c.moveTo(w * 0.06, h);
    c.quadraticCurveTo(w * 0.09 + Math.sin(t * 0.7) * 5, h * 0.45, w * 0.11 + Math.sin(t * 0.9) * 8, h * 0.28);
    c.quadraticCurveTo(w * 0.15, h * 0.48, w * 0.17, h);
    c.closePath();
    c.fill();
  }

  // 2. Autumn Forest
  function drawAutumnForest(c, w, h, t) {
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#f3c778");
    bg.addColorStop(0.45, "#d4833b");
    bg.addColorStop(1, "#3b2316");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    c.save();
    for (let i = 0; i < 6; i++) {
      const bx = w * (0.15 + i * 0.14) + Math.sin(t * 0.3 + i) * (w * 0.015);
      const beam = c.createLinearGradient(bx, 0, bx + w * 0.18, h);
      beam.addColorStop(0, "rgba(255, 244, 196, 0.24)");
      beam.addColorStop(1, "rgba(255, 210, 120, 0)");
      c.fillStyle = beam;
      c.beginPath();
      c.moveTo(bx - w * 0.025, 0);
      c.lineTo(bx + w * 0.04, 0);
      c.lineTo(bx + w * 0.25, h);
      c.lineTo(bx + w * 0.08, h);
      c.closePath();
      c.fill();
    }
    c.restore();

    const ground = c.createLinearGradient(0, h * 0.65, 0, h);
    ground.addColorStop(0, "#7a3b18");
    ground.addColorStop(1, "#2a1409");
    c.fillStyle = ground;
    c.fillRect(0, h * 0.65, w, h * 0.35);

    const streamGrad = c.createLinearGradient(0, h * 0.65, 0, h);
    streamGrad.addColorStop(0, "#d8a86a");
    streamGrad.addColorStop(1, "#4f5d6b");
    c.fillStyle = streamGrad;
    c.beginPath();
    c.moveTo(w * 0.45, h * 0.65);
    c.quadraticCurveTo(w * 0.62, h * 0.8, w * 0.35, h);
    c.lineTo(w * 0.64, h);
    c.quadraticCurveTo(w * 0.76, h * 0.8, w * 0.52, h * 0.65);
    c.closePath();
    c.fill();

    const trunks = [0.14, 0.29, 0.72, 0.86];
    trunks.forEach((tx, idx) => {
      const x = w * tx;
      const sway = Math.sin(t * 0.6 + idx) * (w * 0.004);
      c.fillStyle = idx % 2 === 0 ? "#2c1a11" : "#3c2418";
      c.beginPath();
      c.moveTo(x - w * 0.015, h * 0.88);
      c.lineTo(x - w * 0.007 + sway, 0);
      c.lineTo(x + w * 0.009 + sway, 0);
      c.lineTo(x + w * 0.018, h * 0.88);
      c.closePath();
      c.fill();

      for (let k = 0; k < 5; k++) {
        const cx = x + (k - 2) * (w * 0.032) + sway * 1.4;
        const cy = h * (0.14 + (k % 3) * 0.09);
        const rad = Math.min(w, h) * (0.12 + (k % 2) * 0.04);
        c.fillStyle = k % 2 === 0 ? "rgba(218, 114, 34, 0.68)" : "rgba(242, 178, 62, 0.62)";
        c.beginPath();
        c.arc(cx, cy, rad, 0, Math.PI * 2);
        c.fill();
      }
    });

    particles.forEach((p, i) => {
      if (i > 85) return;
      const lx = ((p.x * w + Math.sin(t * 1.1 + p.phase) * (w * 0.035) + t * (w * 0.014)) % (w + 40)) - 20;
      const ly = ((p.y * h + t * (h * 0.04 + p.vy * h * 0.5)) % (h + 30)) - 15;
      c.save();
      c.translate(lx, ly);
      c.rotate(t * 1.5 + p.phase);
      c.fillStyle = p.hueShift > 0.5 ? "#e05a2b" : "#f2b63d";
      c.beginPath();
      c.ellipse(0, 0, Math.max(1.5, Math.min(w, h) * 0.006 * p.size), Math.max(1, Math.min(w, h) * 0.0032 * p.size), 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });
  }

  // 3. Sakura Garden
  function drawSakuraGarden(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, "#241938");
    sky.addColorStop(0.55, "#683c63");
    sky.addColorStop(1, "#e5989b");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    const sunY = h * 0.48;
    c.fillStyle = "rgba(255, 224, 178, 0.85)";
    c.beginPath();
    c.arc(w * 0.52, sunY, Math.min(w, h) * 0.09, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "rgba(58, 40, 72, 0.72)";
    c.beginPath();
    c.moveTo(0, h * 0.64);
    c.lineTo(w * 0.25, h * 0.44);
    c.lineTo(w * 0.52, h * 0.58);
    c.lineTo(w * 0.78, h * 0.4);
    c.lineTo(w, h * 0.6);
    c.lineTo(w, h * 0.65);
    c.lineTo(0, h * 0.65);
    c.closePath();
    c.fill();

    const pond = c.createLinearGradient(0, h * 0.64, 0, h);
    pond.addColorStop(0, "#493252");
    pond.addColorStop(1, "#1a1426");
    c.fillStyle = pond;
    c.fillRect(0, h * 0.64, w, h * 0.36);

    for (let r = 0; r < 4; r++) {
      const rx = w * (0.25 + r * 0.18);
      const ry = h * (0.76 + (r % 2) * 0.09);
      const prog = (t * 0.35 + r * 0.25) % 1;
      c.strokeStyle = `rgba(255, 200, 215, ${(1 - prog) * 0.38})`;
      c.lineWidth = Math.max(1, Math.min(w, h) * 0.0025);
      c.beginPath();
      c.ellipse(rx, ry, (0.01 + prog * 0.055) * w, (0.004 + prog * 0.02) * h, 0, 0, Math.PI * 2);
      c.stroke();
    }

    c.strokeStyle = "#23141c";
    c.lineWidth = Math.max(4, Math.min(w, h) * 0.015);
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, h * 0.36);
    c.quadraticCurveTo(w * 0.22, h * 0.28, w * 0.44, h * 0.22 + Math.sin(t * 0.8) * 5);
    c.stroke();

    for (let i = 0; i < 24; i++) {
      const bx = w * (0.06 + (i / 24) * 0.4);
      const by = h * (0.28 - (i / 24) * 0.09) + Math.sin(i * 2.1) * (h * 0.045) + Math.sin(t * 0.8 + i) * 4;
      c.fillStyle = i % 2 === 0 ? "rgba(255, 183, 197, 0.82)" : "rgba(255, 218, 228, 0.78)";
      c.beginPath();
      c.arc(bx, by, Math.min(w, h) * (0.02 + (i % 4) * 0.008), 0, Math.PI * 2);
      c.fill();
    }

    particles.forEach((p, i) => {
      if (i > 75) return;
      const px = ((p.x * w + t * (w * 0.025) + Math.sin(t + p.phase) * (w * 0.02)) % (w + 30)) - 15;
      const py = ((p.y * h + t * (h * 0.03) + Math.cos(t * 0.8 + p.phase) * (h * 0.02)) % (h + 30)) - 15;
      c.save();
      c.translate(px, py);
      c.rotate(t * 1.2 + p.phase);
      c.fillStyle = "rgba(255, 204, 218, 0.88)";
      c.beginPath();
      c.ellipse(0, 0, Math.max(1.5, Math.min(w, h) * 0.0055 * p.size), Math.max(1, Math.min(w, h) * 0.003 * p.size), 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });
  }

  // 4. Aurora Fjord
  function drawAuroraFjord(c, w, h, t) {
    const horizon = h * 0.64;
    const sky = c.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#040814");
    sky.addColorStop(1, "#0b1d2e");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    for (let i = 0; i < 65; i++) {
      const sx = rand(i + 5) * w;
      const sy = rand(i + 95) * horizon * 0.85;
      const alpha = 0.3 + 0.6 * Math.abs(Math.sin(t + i));
      c.fillStyle = `rgba(220, 240, 255, ${alpha})`;
      const sz = Math.max(1, Math.min(w, h) * 0.0025);
      c.fillRect(sx, sy, sz, sz);
    }

    const stepX = Math.max(8, Math.floor(w / 90));
    for (let band = 0; band < 3; band++) {
      c.save();
      for (let x = 0; x <= w; x += stepX) {
        const wave = Math.sin(x * 0.006 + t * 0.55 + band * 1.4) * (h * 0.06) + Math.cos(x * 0.012 - t * 0.35) * (h * 0.03);
        const yTop = h * (0.12 + band * 0.07) + wave;
        const curtainH = h * (0.28 + band * 0.04);
        const g = c.createLinearGradient(x, yTop, x, yTop + curtainH);
        g.addColorStop(0, "rgba(40, 235, 160, 0)");
        g.addColorStop(0.45, band === 1 ? "rgba(130, 95, 255, 0.22)" : "rgba(55, 245, 175, 0.25)");
        g.addColorStop(1, "rgba(40, 235, 160, 0)");
        c.fillStyle = g;
        c.fillRect(x, yTop, stepX + 2, curtainH);
      }
      c.restore();
    }

    c.fillStyle = "#08121c";
    c.beginPath();
    c.moveTo(0, horizon);
    c.lineTo(w * 0.22, h * 0.38);
    c.lineTo(w * 0.45, horizon - h * 0.02);
    c.lineTo(w * 0.72, h * 0.34);
    c.lineTo(w, horizon);
    c.closePath();
    c.fill();

    const water = c.createLinearGradient(0, horizon, 0, h);
    water.addColorStop(0, "#0b2230");
    water.addColorStop(1, "#040a12");
    c.fillStyle = water;
    c.fillRect(0, horizon, w, h - horizon);

    const reflStep = Math.max(4, Math.floor(h * 0.012));
    for (let y = horizon + reflStep; y < h; y += reflStep) {
      const shift = Math.sin(t * 1.2 + y * 0.05) * (w * 0.012);
      c.fillStyle = "rgba(65, 235, 175, 0.11)";
      c.fillRect(w * 0.22 + shift, y, w * 0.56, Math.max(1.5, reflStep * 0.4));
    }
  }

  // 5. Mountain Dawn
  function drawMountainDawn(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#2b3a55");
    sky.addColorStop(0.45, "#d88c74");
    sky.addColorStop(0.75, "#f6d198");
    sky.addColorStop(1, "#2a3342");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    const sx = w * 0.62;
    const sy = h * 0.44 + Math.sin(t * 0.12) * (h * 0.012);
    const glowR = Math.min(w, h) * 0.42;
    const glow = c.createRadialGradient(sx, sy, 5, sx, sy, glowR);
    glow.addColorStop(0, "rgba(255, 248, 220, 0.92)");
    glow.addColorStop(0.35, "rgba(255, 198, 130, 0.4)");
    glow.addColorStop(1, "rgba(255, 198, 130, 0)");
    c.fillStyle = glow;
    c.beginPath();
    c.arc(sx, sy, glowR, 0, Math.PI * 2);
    c.fill();

    const ridges = [
      { y: 0.56, amp: 0.14, color: "rgba(92, 82, 105, 0.72)", seed: 1 },
      { y: 0.66, amp: 0.13, color: "rgba(62, 61, 82, 0.85)", seed: 2 },
      { y: 0.78, amp: 0.11, color: "rgba(32, 36, 48, 0.96)", seed: 3 }
    ];
    ridges.forEach((rg) => {
      c.fillStyle = rg.color;
      c.beginPath();
      c.moveTo(0, h);
      for (let x = 0; x <= w; x += Math.max(10, w / 60)) {
        const n = Math.sin(x * 0.004 + rg.seed * 2) * h * rg.amp + Math.cos(x * 0.01 + rg.seed) * h * 0.04;
        c.lineTo(x, h * rg.y - Math.abs(n));
      }
      c.lineTo(w, h);
      c.closePath();
      c.fill();

      const mistX = ((t * (w * 0.012) * rg.seed) % (w * 0.5));
      const mist = c.createLinearGradient(0, h * rg.y - h * 0.05, 0, h * rg.y + h * 0.08);
      mist.addColorStop(0, "rgba(255, 232, 205, 0)");
      mist.addColorStop(0.5, "rgba(255, 232, 205, 0.18)");
      mist.addColorStop(1, "rgba(255, 232, 205, 0)");
      c.fillStyle = mist;
      c.fillRect(-mistX * 0.2, h * rg.y - h * 0.05, w + 100, h * 0.13);
    });

    c.strokeStyle = "rgba(35, 32, 42, 0.75)";
    c.lineWidth = Math.max(1, Math.min(w, h) * 0.0025);
    for (let b = 0; b < 5; b++) {
      const bx = ((w * 0.18 + t * (w * 0.016) + b * (w * 0.03)) % (w + 60)) - 30;
      const by = h * (0.28 + b * 0.03) + Math.sin(t * 2 + b) * (h * 0.01);
      const flap = Math.sin(t * 5 + b * 1.3) * (h * 0.007);
      const wing = Math.min(w, h) * 0.01;
      c.beginPath();
      c.moveTo(bx - wing, by + flap);
      c.quadraticCurveTo(bx - wing * 0.4, by - wing * 0.5, bx, by);
      c.quadraticCurveTo(bx + wing * 0.4, by - wing * 0.5, bx + wing, by + flap);
      c.stroke();
    }
  }

  // 6. Rainy Night City (Neon Reflections)
  function drawRainyTokyo(c, w, h, t) {
    const horizon = h * 0.6;
    const sky = c.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#090814");
    sky.addColorStop(1, "#1c1532");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, horizon);

    // City skyline & glowing windows
    for (let i = 0; i < 18; i++) {
      const bw = w * (0.045 + rand(i + 2) * 0.05);
      const bh = h * (0.16 + rand(i + 9) * 0.34);
      const bx = (i / 18) * w;
      const by = horizon - bh;
      c.fillStyle = i % 2 === 0 ? "#100d20" : "#16112b";
      c.fillRect(bx, by, bw + 2, bh);

      // Neon sign accents
      if (i % 3 === 0) {
        c.fillStyle = i % 6 === 0 ? "rgba(255, 65, 130, 0.72)" : "rgba(45, 225, 240, 0.7)";
        c.fillRect(bx + bw * 0.2, by + bh * 0.25, bw * 0.55, Math.max(3, h * 0.012));
      }
      // Warm windows
      c.fillStyle = "rgba(255, 215, 130, 0.35)";
      for (let wy = by + 12; wy < horizon - 12; wy += Math.max(10, h * 0.035)) {
        if (rand(i * 31 + wy) > 0.45) {
          c.fillRect(bx + bw * 0.25, wy, bw * 0.18, Math.max(3, h * 0.012));
        }
      }
    }

    // Wet street reflections
    const street = c.createLinearGradient(0, horizon, 0, h);
    street.addColorStop(0, "#120e22");
    street.addColorStop(1, "#05040a");
    c.fillStyle = street;
    c.fillRect(0, horizon, w, h - horizon);

    for (let i = 0; i < 24; i++) {
      const rx = rand(i + 50) * w;
      const rw = Math.max(4, w * (0.008 + rand(i + 70) * 0.02));
      const ry = horizon + rand(i + 90) * (h - horizon) * 0.7;
      const rh = h * 0.14;
      const pulse = 0.5 + 0.5 * Math.sin(t * 2 + i);
      c.fillStyle = i % 2 === 0 ? `rgba(255, 65, 130, ${0.14 * pulse})` : `rgba(45, 225, 240, ${0.14 * pulse})`;
      c.fillRect(rx, ry, rw, rh);
    }

    // Falling rain streaks
    c.strokeStyle = "rgba(180, 210, 255, 0.28)";
    c.lineWidth = Math.max(1, w * 0.001);
    for (let i = 0; i < 90; i++) {
      const rx = ((rand(i * 7) * w + t * 45) % w);
      const ry = ((rand(i * 11) * h + t * 480) % h);
      c.beginPath();
      c.moveTo(rx, ry);
      c.lineTo(rx - 3, ry + Math.max(10, h * 0.03));
      c.stroke();
    }
  }

  // 7. Emerald Waterfall
  function drawEmeraldWaterfall(c, w, h, t) {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1d4238");
    bg.addColorStop(0.5, "#112b26");
    bg.addColorStop(1, "#081715");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Sunbeams through canopy
    for (let i = 0; i < 4; i++) {
      const bx = w * (0.2 + i * 0.15) + Math.sin(t * 0.4 + i) * 12;
      const g = c.createLinearGradient(bx, 0, bx + w * 0.12, h * 0.8);
      g.addColorStop(0, "rgba(210, 255, 225, 0.18)");
      g.addColorStop(1, "rgba(210, 255, 225, 0)");
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(bx, 0); c.lineTo(bx + w * 0.06, 0); c.lineTo(bx + w * 0.2, h * 0.85); c.lineTo(bx + w * 0.04, h * 0.85);
      c.closePath(); c.fill();
    }

    // Cliff walls
    c.fillStyle = "#16241f";
    c.fillRect(0, h * 0.18, w * 0.38, h * 0.65);
    c.fillRect(w * 0.62, h * 0.16, w * 0.38, h * 0.67);

    // Waterfall cascade
    const wfX = w * 0.38;
    const wfW = w * 0.24;
    const wfTop = h * 0.15;
    const wfBot = h * 0.78;
    const wfGrad = c.createLinearGradient(0, wfTop, 0, wfBot);
    wfGrad.addColorStop(0, "rgba(180, 240, 235, 0.75)");
    wfGrad.addColorStop(1, "rgba(235, 255, 252, 0.92)");
    c.fillStyle = wfGrad;
    c.fillRect(wfX, wfTop, wfW, wfBot - wfTop);

    // Animated falling water streaks
    c.fillStyle = "rgba(255, 255, 255, 0.45)";
    for (let i = 0; i < 18; i++) {
      const sx = wfX + (i / 18) * wfW;
      const sy = wfTop + ((t * h * (0.45 + rand(i) * 0.3) + rand(i + 5) * h) % (wfBot - wfTop - 20));
      c.fillRect(sx, sy, Math.max(2, wfW * 0.03), Math.max(12, h * 0.08));
    }

    // Pool at base
    const pool = c.createLinearGradient(0, wfBot, 0, h);
    pool.addColorStop(0, "#1a5c54");
    pool.addColorStop(1, "#092422");
    c.fillStyle = pool;
    c.fillRect(0, wfBot, w, h - wfBot);

    // Rising mist at waterfall base
    for (let i = 0; i < 10; i++) {
      const mx = wfX + (i / 10) * wfW + Math.sin(t + i) * 14;
      const my = wfBot + Math.cos(t * 0.8 + i) * 6;
      const mr = Math.min(w, h) * 0.06;
      const mist = c.createRadialGradient(mx, my, 2, mx, my, mr);
      mist.addColorStop(0, "rgba(240, 255, 252, 0.32)");
      mist.addColorStop(1, "rgba(240, 255, 252, 0)");
      c.fillStyle = mist;
      c.beginPath(); c.arc(mx, my, mr, 0, Math.PI * 2); c.fill();
    }
  }

  // 8. Desert Night Dunes
  function drawDesertDunes(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, "#070b1a");
    sky.addColorStop(0.6, "#1b2447");
    sky.addColorStop(1, "#4e3959");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Stars
    for (let i = 0; i < 80; i++) {
      const sx = rand(i + 15) * w;
      const sy = rand(i + 45) * h * 0.6;
      const p = 0.4 + 0.6 * Math.sin(t * 1.4 + i);
      c.fillStyle = `rgba(255, 244, 220, ${p})`;
      c.fillRect(sx, sy, 1.8, 1.8);
    }

    // Crescent-like moon glow
    c.fillStyle = "rgba(255, 232, 185, 0.88)";
    c.beginPath();
    c.arc(w * 0.28, h * 0.25, Math.min(w, h) * 0.045, 0, Math.PI * 2);
    c.fill();

    // Moonlit dunes
    const dunes = [
      { y: 0.62, amp: 0.08, c1: "#5e4352", c2: "#382534", seed: 1 },
      { y: 0.74, amp: 0.09, c1: "#47313d", c2: "#241621", seed: 3 },
      { y: 0.86, amp: 0.07, c1: "#2b1c26", c2: "#120b12", seed: 5 }
    ];
    dunes.forEach((d) => {
      const g = c.createLinearGradient(0, h * (d.y - d.amp), 0, h);
      g.addColorStop(0, d.c1);
      g.addColorStop(1, d.c2);
      c.fillStyle = g;
      c.beginPath();
      c.moveTo(0, h);
      for (let x = 0; x <= w; x += Math.max(12, w / 50)) {
        const y = h * d.y + Math.sin(x * 0.004 + d.seed) * h * d.amp;
        c.lineTo(x, y);
      }
      c.lineTo(w, h);
      c.closePath();
      c.fill();
    });

    // Drifting sand wisps
    particles.forEach((p, i) => {
      if (i > 50) return;
      const sx = ((p.x * w + t * w * 0.06) % (w + 40)) - 20;
      const sy = h * (0.65 + p.y * 0.3) + Math.sin(t + p.phase) * 4;
      c.fillStyle = "rgba(240, 210, 185, 0.22)";
      c.fillRect(sx, sy, Math.max(4, w * 0.012), 1.5);
    });
  }

  // 9. Bamboo Mist Grove
  function drawBambooMist(c, w, h, t) {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1c2b24");
    bg.addColorStop(0.55, "#2f473a");
    bg.addColorStop(1, "#101a15");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Soft mist glow
    const mist = c.createRadialGradient(w * 0.5, h * 0.4, 20, w * 0.5, h * 0.4, Math.max(w, h) * 0.6);
    mist.addColorStop(0, "rgba(215, 235, 220, 0.24)");
    mist.addColorStop(1, "rgba(215, 235, 220, 0)");
    c.fillStyle = mist;
    c.fillRect(0, 0, w, h);

    // Swaying bamboo stalks
    for (let i = 0; i < 14; i++) {
      const bx = w * (0.06 + (i / 14) * 0.88);
      const sway = Math.sin(t * 0.8 + i) * (w * 0.008);
      const thick = Math.max(3, w * (0.004 + (i % 3) * 0.003));
      c.strokeStyle = i % 2 === 0 ? "rgba(18, 34, 24, 0.88)" : "rgba(32, 54, 40, 0.72)";
      c.lineWidth = thick;
      c.beginPath();
      c.moveTo(bx, h);
      c.quadraticCurveTo(bx + sway * 0.5, h * 0.5, bx + sway, 0);
      c.stroke();
    }

    // Fireflies
    particles.forEach((p, i) => {
      if (i > 40) return;
      const fx = p.x * w + Math.sin(t * 0.9 + p.phase) * 28;
      const fy = p.y * h + Math.cos(t * 0.7 + p.phase) * 20;
      const pulse = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.5 + p.phase));
      c.fillStyle = `rgba(195, 255, 130, ${pulse * 0.85})`;
      c.beginPath();
      c.arc(fx, fy, Math.max(1.5, Math.min(w, h) * 0.003 * p.size), 0, Math.PI * 2);
      c.fill();
    });
  }

  // 10. Alpine Winter Evening
  function drawAlpineSnow(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h * 0.68);
    sky.addColorStop(0, "#101b33");
    sky.addColorStop(0.65, "#364b75");
    sky.addColorStop(1, "#827894");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Snowy peaks
    c.fillStyle = "#222e47";
    c.beginPath();
    c.moveTo(0, h * 0.75);
    c.lineTo(w * 0.24, h * 0.34);
    c.lineTo(w * 0.48, h * 0.58);
    c.lineTo(w * 0.74, h * 0.28);
    c.lineTo(w, h * 0.65);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    // Snow slopes
    const snow = c.createLinearGradient(0, h * 0.7, 0, h);
    snow.addColorStop(0, "#aebfd6");
    snow.addColorStop(1, "#5c6f8c");
    c.fillStyle = snow;
    c.fillRect(0, h * 0.74, w, h * 0.26);

    // Falling snow
    particles.forEach((p, i) => {
      if (i > 120) return;
      const sx = ((p.x * w + Math.sin(t * 0.9 + p.phase) * 20) % (w + 20));
      const sy = ((p.y * h + t * (h * 0.05 + p.vy * h * 0.4)) % (h + 20));
      c.fillStyle = "rgba(245, 250, 255, 0.8)";
      c.beginPath();
      c.arc(sx, sy, Math.max(1, Math.min(w, h) * 0.0028 * p.size), 0, Math.PI * 2);
      c.fill();
    });
  }

  // 11. Ocean Sunset
  function drawOceanSunset(c, w, h, t) {
    const horizon = h * 0.58;
    const sky = c.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#1d1436");
    sky.addColorStop(0.45, "#9c324a");
    sky.addColorStop(0.85, "#e87e38");
    sky.addColorStop(1, "#ffd275");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, horizon + 2);

    const sx = w * 0.5;
    const sy = horizon - Math.min(w, h) * 0.04;
    c.fillStyle = "#fff1b8";
    c.beginPath();
    c.arc(sx, sy, Math.min(w, h) * 0.085, 0, Math.PI * 2);
    c.fill();

    const sea = c.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, "#8f3b32");
    sea.addColorStop(0.5, "#36182c");
    sea.addColorStop(1, "#120917");
    c.fillStyle = sea;
    c.fillRect(0, horizon, w, h - horizon);

    for (let row = 0; row < 28; row++) {
      const p = row / 28;
      const y = horizon + p * (h - horizon);
      const waveOffset = Math.sin(t * 1.5 + row * 0.6) * (0.008 + p * 0.02) * w;
      const rw = (0.05 + p * 0.14) * w * (0.8 + 0.2 * Math.sin(t * 2 + row));
      c.fillStyle = `rgba(255, 205, 110, ${0.55 - p * 0.35})`;
      c.fillRect(sx - rw * 0.5 + waveOffset, y, rw, Math.max(2, h * (0.003 + p * 0.003)));
    }
  }

  // 12. Bioluminescent Bay
  function drawBioluminescentBay(c, w, h, t) {
    const horizon = h * 0.56;
    const sky = c.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#020510");
    sky.addColorStop(1, "#08172e");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, horizon + 2);

    for (let i = 0; i < 70; i++) {
      const sx = rand(i + 3) * w;
      const sy = rand(i + 33) * horizon * 0.9;
      c.fillStyle = `rgba(200, 230, 255, ${0.35 + 0.55 * Math.sin(t + i)})`;
      c.fillRect(sx, sy, 1.5, 1.5);
    }

    const sea = c.createLinearGradient(0, horizon, 0, h);
    sea.addColorStop(0, "#041426");
    sea.addColorStop(1, "#020812");
    c.fillStyle = sea;
    c.fillRect(0, horizon, w, h - horizon);

    // Glowing cyan bioluminescent wave crests
    for (let row = 0; row < 16; row++) {
      const p = row / 16;
      const y = horizon + p * (h - horizon);
      const glow = 0.25 + 0.35 * Math.sin(t * 1.6 + row * 0.8);
      c.strokeStyle = `rgba(40, 240, 255, ${glow})`;
      c.lineWidth = Math.max(1.5, h * (0.002 + p * 0.004));
      c.beginPath();
      c.moveTo(0, y);
      for (let x = 0; x <= w; x += Math.max(18, w / 36)) {
        c.lineTo(x, y + Math.sin(x * 0.012 + t * 1.3 + row) * (3 + p * 8));
      }
      c.stroke();
    }

    particles.forEach((p, i) => {
      if (i > 60) return;
      const bx = p.x * w + Math.sin(t + p.phase) * 18;
      const by = horizon + p.y * (h - horizon);
      const a = 0.3 + 0.7 * Math.abs(Math.sin(t * 2 + p.phase));
      c.fillStyle = `rgba(75, 250, 255, ${a})`;
      c.beginPath();
      c.arc(bx, by, Math.max(1, Math.min(w, h) * 0.0025 * p.size), 0, Math.PI * 2);
      c.fill();
    });
  }


  // 13. Snow Digital Clock (real falling snow, 3D sculpted digits, ledge accumulation & gravity shedding)
  const snowDigitalStates = new WeakMap();

  function getSnowDigitalState(canvas) {
    let st = snowDigitalStates.get(canvas);
    if (!st) {
      st = {
        lastT: null,
        lastKey: "",
        simW: 0,
        simH: 0,
        digitMask: null,
        snowMask: null,
        maskCanvas: document.createElement("canvas"),
        maskCtx: null,
        falling: [],
        settled: [],
        shedding: []
      };
      st.maskCtx = st.maskCanvas.getContext("2d", { willReadFrequently: true });
      snowDigitalStates.set(canvas, st);
    }
    return st;
  }

  function buildDigitMask(st, timeStr, simW, simH) {
    if (st.maskCanvas.width !== simW) st.maskCanvas.width = simW;
    if (st.maskCanvas.height !== simH) st.maskCanvas.height = simH;
    const mc = st.maskCtx;
    mc.clearRect(0, 0, simW, simH);
    mc.fillStyle = "#fff";
    const fontSize = Math.round(Math.min(simW * 0.23, simH * 0.44));
    mc.font = `800 ${fontSize}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    mc.textAlign = "center";
    mc.textBaseline = "middle";
    mc.fillText(timeStr, simW / 2, simH * 0.47);
    const data = mc.getImageData(0, 0, simW, simH).data;
    const mask = new Uint8Array(simW * simH);
    for (let i = 0; i < simW * simH; i++) {
      mask[i] = data[i * 4 + 3] > 110 ? 1 : 0;
    }
    return mask;
  }

  function drawSnowDigitalClock(c, w, h, t) {
    const st = getSnowDigitalState(c.canvas);
    const dt = st.lastT === null ? 0.016 : Math.min(0.05, Math.max(0.001, t - st.lastT));
    st.lastT = t;

    // Winter night sky
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#050b18");
    sky.addColorStop(0.62, "#101f38");
    sky.addColorStop(1, "#1b2d4a");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Subtle winter moon glow
    const moonGlow = c.createRadialGradient(w * 0.82, h * 0.2, 4, w * 0.82, h * 0.2, Math.min(w, h) * 0.35);
    moonGlow.addColorStop(0, "rgba(210, 230, 255, 0.16)");
    moonGlow.addColorStop(1, "rgba(16, 31, 56, 0)");
    c.fillStyle = moonGlow;
    c.fillRect(0, 0, w, h);

    // Subtle distant winter mountains & soft New Year pine silhouettes (muted, non-distracting)
    c.fillStyle = "rgba(18, 34, 60, 0.65)";
    c.beginPath();
    c.moveTo(0, h * 0.86);
    c.lineTo(w * 0.16, h * 0.66);
    c.lineTo(w * 0.34, h * 0.78);
    c.lineTo(w * 0.56, h * 0.62);
    c.lineTo(w * 0.78, h * 0.77);
    c.lineTo(w * 0.92, h * 0.68);
    c.lineTo(w, h * 0.82);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    // Soft pine silhouettes on left and right flanks
    const pinePositions = [0.06, 0.11, 0.16, 0.22, 0.78, 0.84, 0.89, 0.94];
    pinePositions.forEach((px, idx) => {
      const tx = w * px;
      const baseY = h * (0.85 - Math.sin(px * Math.PI) * 0.04);
      const treeH = h * (0.11 + (idx % 3) * 0.035);
      const treeW = Math.min(w, h) * (0.045 + (idx % 2) * 0.012);
      c.fillStyle = idx % 2 === 0 ? "rgba(14, 27, 48, 0.82)" : "rgba(19, 36, 62, 0.74)";
      for (let tier = 0; tier < 3; tier++) {
        const ty = baseY - treeH * (0.28 * tier);
        const tw = treeW * (1 - tier * 0.24);
        const th = treeH * 0.48;
        c.beginPath();
        c.moveTo(tx, ty - th);
        c.lineTo(tx - tw, ty);
        c.lineTo(tx + tw, ty);
        c.closePath();
        c.fill();
      }
      // Subtle snow dusting on upper pine tips
      c.fillStyle = "rgba(195, 218, 242, 0.22)";
      c.beginPath();
      c.moveTo(tx, baseY - treeH * 1.04);
      c.lineTo(tx - treeW * 0.28, baseY - treeH * 0.84);
      c.lineTo(tx + treeW * 0.28, baseY - treeH * 0.84);
      c.closePath();
      c.fill();
    });

    // Tiny distant cozy cabin silhouette on the left slope with a soft warm window
    const cabX = w * 0.27;
    const cabY = h * 0.805;
    const cabW = Math.min(w, h) * 0.042;
    const cabH = cabW * 0.65;
    c.fillStyle = "rgba(14, 24, 42, 0.85)";
    c.fillRect(cabX - cabW / 2, cabY - cabH, cabW, cabH);
    c.beginPath();
    c.moveTo(cabX - cabW * 0.62, cabY - cabH);
    c.lineTo(cabX, cabY - cabH * 1.65);
    c.lineTo(cabX + cabW * 0.62, cabY - cabH);
    c.closePath();
    c.fill();
    c.fillStyle = "rgba(255, 204, 125, 0.42)";
    c.fillRect(cabX - cabW * 0.16, cabY - cabH * 0.62, cabW * 0.32, cabH * 0.34);

    // Snowy ground hill
    const groundYAt = (xNorm) => h * (0.855 - Math.sin(xNorm * Math.PI) * 0.045);
    c.fillStyle = "#c8daed";
    c.beginPath();
    c.moveTo(0, h * 0.855);
    c.quadraticCurveTo(w * 0.5, h * 0.765, w, h * 0.855);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    const simW = 280;
    const simH = Math.max(120, Math.round(simW * (h / Math.max(1, w))));
    const scaleX = w / simW;
    const scaleY = h / simH;

    if (st.simW !== simW || st.simH !== simH) {
      st.simW = simW;
      st.simH = simH;
      st.digitMask = buildDigitMask(st, timeStr, simW, simH);
      st.snowMask = new Uint8Array(simW * simH);
      st.settled = [];
      st.shedding = [];
      st.lastKey = timeStr;
      st.falling = Array.from({ length: 280 }, (_, i) => ({
        x: rand(i + 11) * simW,
        y: rand(i + 53) * simH * 0.88,
        vx: 0,
        vy: 18 + rand(i + 97) * 20,
        r: 0.75 + rand(i + 131) * 0.85,
        phase: rand(i + 173) * 6.28
      }));
    } else if (timeStr !== st.lastKey) {
      // Digit(s) changed: rebuild digit mask and release unsupported snow!
      const newMask = buildDigitMask(st, timeStr, simW, simH);
      const newSnowMask = new Uint8Array(simW * simH);
      const kept = [];
      for (let i = 0; i < st.settled.length; i++) {
        const p = st.settled[i];
        const idx = p.gy * simW + p.gx;
        const below1 = p.gy + 1 < simH ? newMask[(p.gy + 1) * simW + p.gx] : 0;
        const below2 = p.gy + 2 < simH ? newMask[(p.gy + 2) * simW + p.gx] : 0;
        const insideNew = newMask[idx] === 1;
        if (!insideNew && (below1 === 1 || below2 === 1)) {
          kept.push(p);
          newSnowMask[idx] = 1;
        } else if (st.shedding.length < 900) {
          st.shedding.push({
            x: p.x,
            y: p.y,
            vx: (Math.random() - 0.5) * 26,
            vy: 8 + Math.random() * 18,
            r: p.r,
            life: 1.0
          });
        }
      }
      st.digitMask = newMask;
      st.snowMask = newSnowMask;
      st.settled = kept;
      st.lastKey = timeStr;
    }

    // Draw 3D sculpted digits (solid obstacle objects)
    const fontSizePx = Math.round(Math.min(w * 0.23, h * 0.44));
    c.save();
    c.font = `800 ${fontSizePx}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    const depth = Math.max(2, Math.min(w, h) * 0.008);
    c.fillStyle = "rgba(5, 10, 20, 0.72)";
    c.fillText(timeStr, w / 2 + depth, h * 0.47 + depth * 1.2);

    const digitGrad = c.createLinearGradient(0, h * 0.25, 0, h * 0.68);
    digitGrad.addColorStop(0, "#2b4060");
    digitGrad.addColorStop(0.55, "#1b2b44");
    digitGrad.addColorStop(1, "#111c2e");
    c.fillStyle = digitGrad;
    c.fillText(timeStr, w / 2, h * 0.47);

    c.strokeStyle = "rgba(150, 195, 240, 0.32)";
    c.lineWidth = Math.max(1, Math.min(w, h) * 0.0025);
    c.strokeText(timeStr, w / 2, h * 0.47);
    c.restore();

    // Physics step for falling snow
    const wind = Math.sin(t * 0.35) * 6;
    const gravity = 28;
    for (let i = 0; i < st.falling.length; i++) {
      const f = st.falling[i];
      f.vy = Math.min(46, f.vy + gravity * dt * 0.4);
      const flutter = Math.sin(t * 2.4 + f.phase) * 7;
      f.x += (f.vx + wind + flutter) * dt;
      f.y += f.vy * dt;
      f.vx *= 0.94;

      if (f.x < 0) f.x += simW;
      if (f.x >= simW) f.x -= simW;

      const gx = Math.floor(f.x);
      const gy = Math.floor(f.y);
      const gSimY = groundYAt(f.x / simW) / scaleY;

      if (f.y >= gSimY) {
        f.x = Math.random() * simW;
        f.y = -Math.random() * 10;
        f.vx = 0;
        f.vy = 16 + Math.random() * 20;
        continue;
      }

      if (gx >= 1 && gx < simW - 1 && gy >= 1 && gy < simH - 2) {
        const idx = gy * simW + gx;
        const hitDigit = st.digitMask[idx] === 1;
        const hitSnow = st.snowMask[idx] > 0;
        if (hitDigit || hitSnow) {
          const aboveIdx = (gy - 1) * simW + gx;
          const isTopSurface = st.digitMask[aboveIdx] === 0 && st.snowMask[aboveIdx] === 0;
          if (isTopSurface && st.settled.length < 1300) {
            // Measure left & right surface drop-off to check slope
            const scanY = (sx) => {
              for (let yy = Math.max(0, gy - 3); yy <= Math.min(simH - 1, gy + 5); yy++) {
                const k = yy * simW + sx;
                if (st.digitMask[k] === 1 || st.snowMask[k] > 0) return yy;
              }
              return gy + 6;
            };
            const yL = scanY(Math.max(0, gx - 2));
            const yR = scanY(Math.min(simW - 1, gx + 2));
            const steepL = yL - gy > 1;
            const steepR = yR - gy > 1;

            if (steepL && !steepR) {
              f.x -= 1.4;
              f.y = gy - 0.5;
              f.vx = -18 - Math.random() * 12;
              f.vy = 14;
            } else if (steepR && !steepL) {
              f.x += 1.4;
              f.y = gy - 0.5;
              f.vx = 18 + Math.random() * 12;
              f.vy = 14;
            } else if (steepL && steepR) {
              const dir = Math.random() < 0.5 ? -1 : 1;
              f.x += dir * 1.4;
              f.vx = dir * 18;
              f.vy = 16;
            } else if (st.snowMask[aboveIdx] === 0) {
              // Check snow thickness below so caps stay crisp and natural
              let pile = 0;
              for (let py = gy; py < Math.min(simH, gy + 5); py++) {
                if (st.snowMask[py * simW + gx] > 0) pile++;
                else break;
              }
              if (pile < 3) {
                st.snowMask[aboveIdx] = 1;
                st.settled.push({
                  x: f.x,
                  y: gy - 0.25,
                  gx,
                  gy: gy - 1,
                  r: f.r * (0.95 + Math.random() * 0.3)
                });
                f.x = Math.random() * simW;
                f.y = -Math.random() * 10;
                f.vx = 0;
                f.vy = 16 + Math.random() * 20;
              } else {
                // Roll off full snowdrift
                const dir = yL >= yR ? -1 : 1;
                f.x += dir * 1.5;
                f.vx = dir * 16;
                f.vy = 14;
              }
            }
          } else {
            // Hit vertical side wall: deflect gently downward along side
            f.vx += (Math.random() - 0.5) * 14;
          }
        }
      }
    }

    // Update shedding snow cascading off changed digits
    for (let i = st.shedding.length - 1; i >= 0; i--) {
      const s = st.shedding[i];
      s.vy = Math.min(95, s.vy + 75 * dt);
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      const gSimY = groundYAt(s.x / simW) / scaleY;
      if (s.y >= gSimY) {
        st.shedding.splice(i, 1);
      } else {
        c.fillStyle = `rgba(240, 247, 255, ${0.92 * s.life})`;
        c.beginPath();
        c.arc(s.x * scaleX, s.y * scaleY, Math.max(1.2, s.r * scaleX * 0.9), 0, Math.PI * 2);
        c.fill();
      }
    }

    // Draw settled snowdrifts on digit ledges (soft cool shadow + bright snow top)
    c.fillStyle = "rgba(175, 205, 238, 0.45)";
    for (let i = 0; i < st.settled.length; i++) {
      const p = st.settled[i];
      c.beginPath();
      c.arc(p.x * scaleX, p.y * scaleY + Math.max(1, scaleY * 0.35), Math.max(1.4, p.r * scaleX * 1.15), 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = "rgba(244, 249, 255, 0.96)";
    for (let i = 0; i < st.settled.length; i++) {
      const p = st.settled[i];
      c.beginPath();
      c.arc(p.x * scaleX, p.y * scaleY, Math.max(1.3, p.r * scaleX * 1.05), 0, Math.PI * 2);
      c.fill();
    }

    // Draw falling snowflakes
    c.fillStyle = "rgba(255, 255, 255, 0.82)";
    for (let i = 0; i < st.falling.length; i++) {
      const f = st.falling[i];
      c.beginPath();
      c.arc(f.x * scaleX, f.y * scaleY, Math.max(1, f.r * scaleX * 0.72), 0, Math.PI * 2);
      c.fill();
    }
  }

  // 14. Snow Analog Clock (real falling snow, collision with rotating hands, & gravity sliding off tilted edges)
  const snowAnalogStates = new WeakMap();

  function getSnowAnalogState(canvas) {
    let st = snowAnalogStates.get(canvas);
    if (!st) {
      st = {
        lastT: null,
        lastW: 0,
        lastH: 0,
        flakes: []
      };
      snowAnalogStates.set(canvas, st);
    }
    return st;
  }

  function drawSnowAnalogClock(c, w, h, t) {
    const st = getSnowAnalogState(c.canvas);
    const dt = st.lastT === null ? 0.016 : Math.min(0.05, Math.max(0.001, t - st.lastT));
    st.lastT = t;

    const bg = c.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    bg.addColorStop(0, "#192438");
    bg.addColorStop(1, "#070b13");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle muted winter horizon & pine silhouettes at the bottom (low contrast, non-distracting)
    c.fillStyle = "rgba(15, 25, 42, 0.55)";
    c.beginPath();
    c.moveTo(0, h * 0.89);
    c.quadraticCurveTo(w * 0.5, h * 0.83, w, h * 0.89);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    [0.08, 0.14, 0.21, 0.79, 0.86, 0.93].forEach((px, idx) => {
      const tx = w * px;
      const baseY = h * 0.895;
      const treeH = h * (0.08 + (idx % 2) * 0.03);
      const treeW = Math.min(w, h) * 0.035;
      c.fillStyle = "rgba(12, 20, 35, 0.65)";
      c.beginPath();
      c.moveTo(tx, baseY - treeH);
      c.lineTo(tx - treeW, baseY);
      c.lineTo(tx + treeW, baseY);
      c.closePath();
      c.fill();
    });

    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.35;

    // Subtle outer dial ring
    c.strokeStyle = "rgba(180, 210, 245, 0.16)";
    c.lineWidth = Math.max(1.5, radius * 0.015);
    c.beginPath();
    c.arc(cx, cy, radius * 1.03, 0, Math.PI * 2);
    c.stroke();

    // Sculpted hour markers
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const r1 = radius * 0.87;
      const r2 = radius * (i % 3 === 0 ? 0.98 : 0.94);
      c.strokeStyle = i % 3 === 0 ? "rgba(225, 238, 255, 0.8)" : "rgba(180, 205, 235, 0.38)";
      c.lineWidth = i % 3 === 0 ? Math.max(2.5, radius * 0.024) : Math.max(1.2, radius * 0.011);
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      c.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      c.stroke();
    }

    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;

    const hands = [
      { key: "h", angle: (hr / 12) * Math.PI * 2 - Math.PI / 2, len: radius * 0.54, halfW: Math.max(3, radius * 0.028), color: "#c8d7e8" },
      { key: "m", angle: (min / 60) * Math.PI * 2 - Math.PI / 2, len: radius * 0.78, halfW: Math.max(2.2, radius * 0.02), color: "#e6effa" },
      { key: "s", angle: (sec / 60) * Math.PI * 2 - Math.PI / 2, len: radius * 0.86, halfW: Math.max(1.2, radius * 0.008), color: "#7cc0ff" }
    ];

    // Draw physical hands
    hands.forEach((hd) => {
      c.save();
      c.shadowColor = "rgba(0, 0, 0, 0.45)";
      c.shadowBlur = Math.max(3, radius * 0.04);
      c.shadowOffsetY = Math.max(1.5, radius * 0.02);
      c.strokeStyle = hd.color;
      c.lineWidth = hd.halfW * 2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(cx, cy);
      c.lineTo(cx + Math.cos(hd.angle) * hd.len, cy + Math.sin(hd.angle) * hd.len);
      c.stroke();
      c.restore();
    });

    // Center cap
    c.fillStyle = "#eef5fc";
    c.beginPath();
    c.arc(cx, cy, Math.max(4, radius * 0.036), 0, Math.PI * 2);
    c.fill();

    // Initialize or rescale particles
    if (st.flakes.length === 0 || Math.abs(w - st.lastW) > 15 || Math.abs(h - st.lastH) > 15) {
      st.lastW = w;
      st.lastH = h;
      st.flakes = Array.from({ length: 240 }, (_, i) => ({
        state: "fall",
        x: rand(i + 13) * w,
        y: rand(i + 47) * h,
        vx: 0,
        vy: radius * (0.24 + rand(i + 79) * 0.22),
        r: Math.max(1.2, radius * (0.011 + rand(i + 113) * 0.01)),
        phase: rand(i + 149) * 6.28,
        hand: null,
        along: 0,
        offset: 0,
        slideV: 0
      }));
    }

    const gravity = radius * 0.65;
    const maxVy = radius * 0.55;
    const wind = Math.sin(t * 0.4) * radius * 0.05;
    const mu = 0.24; // static friction threshold (~14 deg from horizontal)

    for (let i = 0; i < st.flakes.length; i++) {
      const f = st.flakes[i];
      if (f.state === "fall") {
        f.vy = Math.min(maxVy, f.vy + gravity * dt * 0.45);
        f.x += (f.vx + wind + Math.sin(t * 2.2 + f.phase) * radius * 0.04) * dt;
        f.y += f.vy * dt;
        f.vx *= 0.94;

        if (f.x < -10) f.x += w + 20;
        if (f.x > w + 10) f.x -= w + 20;
        if (f.y > h + 10) {
          f.x = Math.random() * w;
          f.y = -Math.random() * 20;
          f.vx = 0;
          f.vy = radius * (0.22 + Math.random() * 0.2);
          continue;
        }

        // Collision test against hour, minute, and second hands
        for (let hi = 0; hi < hands.length; hi++) {
          const hd = hands[hi];
          const ux = Math.cos(hd.angle);
          const uy = Math.sin(hd.angle);
          // Pick the upward-pointing perpendicular normal (ny <= 0)
          let nx = -uy;
          let ny = ux;
          if (ny > 0) {
            nx = -nx;
            ny = -ny;
          }
          const dx = f.x - cx;
          const dy = f.y - cy;
          const along = dx * ux + dy * uy;
          const perp = dx * nx + dy * ny;

          if (along >= radius * 0.06 && along <= hd.len * 0.98 && Math.abs(perp) <= hd.halfW + f.r * 1.4) {
            const steepness = Math.abs(uy);
            if (steepness < 0.58) {
              // Land & stick on top surface of the hand
              f.state = "hand";
              f.hand = hd.key;
              f.along = along;
              f.offset = hd.halfW + f.r * 0.65 + Math.random() * (hd.halfW * 0.5);
              f.slideV = 0;
            } else {
              // Hand is too steep: snow deflects/slides downward along the slope
              const dir = uy >= 0 ? 1 : -1;
              f.vx += ux * dir * radius * 0.22;
              f.vy = Math.max(f.vy, radius * 0.35);
            }
            break;
          }
        }
      } else {
        // Attached to a rotating hand: apply gravity along tilted axis
        const hd = hands.find((x) => x.key === f.hand);
        if (!hd) {
          f.state = "fall";
          continue;
        }
        const ux = Math.cos(hd.angle);
        const uy = Math.sin(hd.angle);
        let nx = -uy;
        let ny = ux;
        if (ny > 0) {
          nx = -nx;
          ny = -ny;
        }

        // Gravity component along hand: uy = sin(angle)
        const absSin = Math.abs(uy);
        if (absSin > mu) {
          const sign = uy >= 0 ? 1 : -1;
          const accel = (absSin - mu) * sign * (radius * 1.25);
          f.slideV += accel * dt;
          f.along += f.slideV * dt;
        } else {
          f.slideV *= 0.85;
        }

        const wx = cx + ux * f.along + nx * f.offset;
        const wy = cy + uy * f.along + ny * f.offset;
        f.x = wx;
        f.y = wy;

        // Shed snow if it slides off the tip, slides into center hub, or hand is nearly vertical
        const tooVertical = (hd.key === "s" && absSin > 0.68) || absSin > 0.86;
        if (f.along > hd.len || f.along < radius * 0.04 || tooVertical) {
          f.state = "fall";
          f.hand = null;
          f.vx = ux * f.slideV * 0.45 + (Math.random() - 0.5) * radius * 0.08;
          f.vy = Math.max(radius * 0.18, uy * f.slideV * 0.45 + radius * 0.14);
        }
      }

      c.fillStyle = f.state === "hand" ? "rgba(246, 251, 255, 0.96)" : "rgba(235, 244, 255, 0.72)";
      c.beginPath();
      c.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      c.fill();
    }
  }

  // 15. Bat Flock Clock (bats fly and form HH:MM against a lighter twilight sky; only changed digits rearrange)
  const charSampleCanvas = document.createElement("canvas");
  const charSampleCtx = charSampleCanvas.getContext("2d");

  function sampleCharPoints(ch, centerX, centerY, targetH, step) {
    const sw = 120;
    const sh = 140;
    if (charSampleCanvas.width !== sw) charSampleCanvas.width = sw;
    if (charSampleCanvas.height !== sh) charSampleCanvas.height = sh;
    charSampleCtx.clearRect(0, 0, sw, sh);
    charSampleCtx.fillStyle = "#fff";
    charSampleCtx.font = "bold 104px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
    charSampleCtx.textAlign = "center";
    charSampleCtx.textBaseline = "middle";
    charSampleCtx.fillText(ch, sw / 2, sh / 2);
    const data = charSampleCtx.getImageData(0, 0, sw, sh).data;
    const pts = [];
    const scale = targetH / sh;
    const offsetX = centerX - (sw * scale) / 2;
    const offsetY = centerY - (sh * scale) / 2;
    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        if (data[(y * sw + x) * 4 + 3] > 128) {
          pts.push({
            x: offsetX + x * scale,
            y: offsetY + y * scale
          });
        }
      }
    }
    return pts;
  }

  // Slot allocation: 4 digit slots (40 bats each), 1 colon slot (12 bats), 18 ambient roaming bats = 190 total
  const BAT_SLOT_COUNTS = [40, 40, 12, 40, 40];
  const batClockState = {
    lastKey: "",
    lastW: 0,
    lastH: 0,
    bats: (() => {
      const arr = [];
      let idx = 0;
      for (let s = 0; s < BAT_SLOT_COUNTS.length; s++) {
        for (let k = 0; k < BAT_SLOT_COUNTS[s]; k++) {
          arr.push({
            slot: s,
            slotIdx: k,
            x: rand(idx + 1) * 1000,
            y: rand(idx + 99) * 600,
            tx: 500,
            ty: 300,
            wingPhase: rand(idx + 300) * 6.28,
            roam: false
          });
          idx++;
        }
      }
      while (arr.length < 190) {
        arr.push({
          slot: -1,
          slotIdx: arr.length,
          x: rand(idx + 1) * 1000,
          y: rand(idx + 99) * 600,
          tx: 500,
          ty: 300,
          wingPhase: rand(idx + 300) * 6.28,
          roam: true
        });
        idx++;
      }
      return arr;
    })()
  };

  function drawBatFlockClock(c, w, h, t) {
    // Lighter twilight plum-crimson sky so dark bats stand out clearly
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#2b1640");
    sky.addColorStop(0.52, "#733060");
    sky.addColorStop(1, "#321636");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Brighter, wider dusk moon behind the flock for high contrast
    const mx = w * 0.5;
    const my = h * 0.46;
    const mr = Math.min(w, h) * 0.30;
    const glow = c.createRadialGradient(mx, my, mr * 0.18, mx, my, mr * 1.85);
    glow.addColorStop(0, "rgba(255, 228, 195, 0.96)");
    glow.addColorStop(0.45, "rgba(240, 140, 145, 0.46)");
    glow.addColorStop(1, "rgba(115, 48, 96, 0)");
    c.fillStyle = glow;
    c.beginPath();
    c.arc(mx, my, mr * 1.85, 0, Math.PI * 2);
    c.fill();

    c.fillStyle = "rgba(255, 238, 210, 0.94)";
    c.beginPath();
    c.arc(mx, my, mr * 0.72, 0, Math.PI * 2);
    c.fill();

    // Silhouette hills
    c.fillStyle = "#160a1c";
    c.beginPath();
    c.moveTo(0, h * 0.85);
    c.quadraticCurveTo(w * 0.25, h * 0.76, w * 0.55, h * 0.84);
    c.quadraticCurveTo(w * 0.82, h * 0.78, w, h * 0.86);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    const sizeChanged = Math.abs(w - batClockState.lastW) > 15 || Math.abs(h - batClockState.lastH) > 15;

    if (timeStr !== batClockState.lastKey || sizeChanged) {
      const prevKey = batClockState.lastKey;
      batClockState.lastKey = timeStr;
      batClockState.lastW = w;
      batClockState.lastH = h;

      const targetH = Math.min(w * 0.28, h * 0.46);
      const digitAdv = targetH * 0.66;
      const colonAdv = targetH * 0.34;
      const totalW = digitAdv * 4 + colonAdv;
      const startX = w / 2 - totalW / 2;
      const slotCenters = [
        startX + digitAdv * 0.5,
        startX + digitAdv * 1.5,
        startX + digitAdv * 2 + colonAdv * 0.5,
        startX + digitAdv * 2 + colonAdv + digitAdv * 0.5,
        startX + digitAdv * 2 + colonAdv + digitAdv * 1.5
      ];
      const step = w < 450 ? 6 : 4;

      // Determine which character slots actually changed
      const changedSlots = new Set();
      for (let s = 0; s < 5; s++) {
        if (sizeChanged || !prevKey || prevKey[s] !== timeStr[s]) {
          changedSlots.add(s);
        }
      }

      // Resample and reassign ONLY bats belonging to changed slots
      for (const s of changedSlots) {
        const pts = sampleCharPoints(timeStr[s], slotCenters[s], h * 0.46, targetH, step);
        const cap = BAT_SLOT_COUNTS[s];
        const slotBats = batClockState.bats.filter((b) => b.slot === s);
        slotBats.forEach((b, k) => {
          if (pts.length > 0 && k < cap) {
            const p = pts[Math.floor((k / cap) * pts.length)];
            b.tx = p.x;
            b.ty = p.y;
            b.roam = false;
          } else {
            b.roam = true;
          }
        });
      }
    }

    c.strokeStyle = "#0e0614";
    c.lineWidth = Math.max(2, Math.min(w, h) * 0.0036);
    c.lineCap = "round";
    const wing = Math.max(4.5, Math.min(w, h) * 0.0095);

    batClockState.bats.forEach((b, idx) => {
      if (b.roam) {
        b.tx = ((rand(idx + 5) * 0.8 + 0.1) * w) + Math.sin(t * 0.8 + idx) * (w * 0.15);
        b.ty = ((rand(idx + 17) * 0.5 + 0.15) * h) + Math.cos(t * 0.9 + idx) * (h * 0.12);
      }
      const jitterX = Math.sin(t * 3 + idx) * 2.5;
      const jitterY = Math.cos(t * 2.7 + idx) * 2.5;
      b.x += (b.tx + jitterX - b.x) * 0.08;
      b.y += (b.ty + jitterY - b.y) * 0.08;

      const flap = Math.sin(t * 11 + b.wingPhase) * (wing * 0.55);
      c.beginPath();
      c.moveTo(b.x - wing, b.y + flap);
      c.quadraticCurveTo(b.x - wing * 0.4, b.y - wing * 0.4, b.x, b.y);
      c.quadraticCurveTo(b.x + wing * 0.4, b.y - wing * 0.4, b.x + wing, b.y + flap);
      c.stroke();
    });
  }

  // 16. Live Weather Painting (Open-Meteo public CORS API with safe fallback)
  const weatherState = {
    fetchedAt: 0,
    temp: -2,
    code: 71,
    wind: 12,
    isDay: 0,
    loading: false
  };

  function fetchLiveWeather() {
    const now = Date.now();
    if (weatherState.loading || now - weatherState.fetchedAt < 900000) return;
    weatherState.loading = true;
    fetch("https://api.open-meteo.com/v1/forecast?latitude=48.4647&longitude=35.0462&current=temperature_2m,weather_code,wind_speed_10m,is_day")
      .then((r) => r.json())
      .then((d) => {
        if (d && d.current) {
          weatherState.temp = Math.round(d.current.temperature_2m);
          weatherState.code = d.current.weather_code;
          weatherState.wind = Math.round(d.current.wind_speed_10m);
          weatherState.isDay = d.current.is_day;
          weatherState.fetchedAt = Date.now();
        }
      })
      .catch(() => {})
      .finally(() => { weatherState.loading = false; });
  }

  function weatherLabel(code) {
    if (code === 0) return "Ясно";
    if (code <= 3) return "Облачно";
    if (code <= 48) return "Туман";
    if (code <= 67 || (code >= 80 && code <= 82)) return "Дождь";
    if (code <= 77 || code >= 85) return "Снег";
    return "Гроза";
  }

  function drawLiveWeather(c, w, h, t) {
    fetchLiveWeather();
    const isDay = weatherState.isDay === 1;
    const isRain = (weatherState.code >= 51 && weatherState.code <= 67) || (weatherState.code >= 80 && weatherState.code <= 82);
    const isSnow = (weatherState.code >= 71 && weatherState.code <= 77) || weatherState.code === 85 || weatherState.code === 86;

    const sky = c.createLinearGradient(0, 0, 0, h);
    if (isDay) {
      sky.addColorStop(0, "#1c4a78");
      sky.addColorStop(0.65, "#4c82ad");
      sky.addColorStop(1, "#8bb5cf");
    } else {
      sky.addColorStop(0, "#081021");
      sky.addColorStop(0.65, "#172947");
      sky.addColorStop(1, "#2a3c59");
    }
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    // Sun or Moon
    c.fillStyle = isDay ? "rgba(255, 240, 180, 0.9)" : "rgba(235, 244, 255, 0.85)";
    c.beginPath();
    c.arc(w * 0.76, h * 0.28, Math.min(w, h) * 0.065, 0, Math.PI * 2);
    c.fill();

    // Soft drifting clouds
    for (let i = 0; i < 6; i++) {
      const cx = ((w * (0.1 + i * 0.2) + t * (8 + weatherState.wind * 0.6)) % (w + 180)) - 90;
      const cy = h * (0.22 + (i % 3) * 0.09);
      c.fillStyle = isDay ? "rgba(255, 255, 255, 0.25)" : "rgba(180, 200, 230, 0.14)";
      c.beginPath();
      c.ellipse(cx, cy, w * 0.12, h * 0.045, 0, 0, Math.PI * 2);
      c.fill();
    }

    // Horizon hills
    c.fillStyle = isDay ? "#1f3d38" : "#0b1524";
    c.beginPath();
    c.moveTo(0, h * 0.78);
    c.quadraticCurveTo(w * 0.3, h * 0.68, w * 0.6, h * 0.76);
    c.quadraticCurveTo(w * 0.85, h * 0.7, w, h * 0.78);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    // Precipitation
    if (isRain) {
      c.strokeStyle = "rgba(190, 220, 255, 0.4)";
      c.lineWidth = 1.2;
      for (let i = 0; i < 80; i++) {
        const rx = ((rand(i * 3) * w + t * 35) % w);
        const ry = ((rand(i * 7) * h + t * 420) % h);
        c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 3, ry + 14); c.stroke();
      }
    } else if (isSnow) {
      c.fillStyle = "rgba(245, 250, 255, 0.8)";
      particles.slice(0, 90).forEach((p) => {
        const sx = ((p.x * w + Math.sin(t + p.phase) * 20) % w + w) % w;
        const sy = ((p.y * h + t * p.vy * h) % h);
        c.beginPath(); c.arc(sx, sy, Math.max(1.2, Math.min(w, h) * 0.003 * p.size), 0, Math.PI * 2); c.fill();
      });
    }

    // Integrated artistic weather typography
    const tempStr = (weatherState.temp > 0 ? "+" : "") + weatherState.temp + "°";
    c.fillStyle = "rgba(255, 252, 245, 0.92)";
    c.font = `300 ${Math.round(Math.min(w, h) * 0.2)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    c.textAlign = "left";
    c.textBaseline = "bottom";
    c.fillText(tempStr, w * 0.09, h * 0.86);

    c.fillStyle = "rgba(230, 238, 248, 0.76)";
    c.font = `400 ${Math.round(Math.min(w, h) * 0.045)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    c.fillText(`${weatherLabel(weatherState.code)}  •  Ветер ${weatherState.wind} км/ч`, w * 0.095, h * 0.91);
  }

  // 17. Crypto Horizon (Live BTC, ETH, SOL from Binance public API with fallback)
  const cryptoState = {
    fetchedAt: 0,
    loading: false,
    coins: [
      { sym: "BTC", price: 98420, change: 2.4, color: "#f7931a" },
      { sym: "ETH", price: 3680, change: 1.8, color: "#627eea" },
      { sym: "SOL", price: 228, change: -0.9, color: "#14f195" }
    ]
  };

  function fetchCrypto() {
    const now = Date.now();
    if (cryptoState.loading || now - cryptoState.fetchedAt < 60000) return;
    cryptoState.loading = true;
    fetch("https://api.binance.com/api/v3/ticker/24hr?symbols=%5B%22BTCUSDT%22,%22ETHUSDT%22,%22SOLUSDT%22%5D")
      .then((r) => r.json())
      .then((arr) => {
        if (Array.isArray(arr)) {
          arr.forEach((item) => {
            const sym = item.symbol.replace("USDT", "");
            const target = cryptoState.coins.find((c) => c.sym === sym);
            if (target) {
              target.price = Number(item.lastPrice);
              target.change = Number(item.priceChangePercent);
            }
          });
          cryptoState.fetchedAt = Date.now();
        }
      })
      .catch(() => {})
      .finally(() => { cryptoState.loading = false; });
  }

  function drawCryptoHorizon(c, w, h, t) {
    fetchCrypto();
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#050711");
    bg.addColorStop(0.58, "#121029");
    bg.addColorStop(1, "#060812");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle cosmic stars
    for (let i = 0; i < 60; i++) {
      const sx = rand(i + 8) * w;
      const sy = rand(i + 48) * h * 0.65;
      c.fillStyle = `rgba(210, 225, 255, ${0.3 + 0.5 * Math.sin(t + i)})`;
      c.fillRect(sx, sy, 1.5, 1.5);
    }

    // Animated market pulse waves along the horizon
    const horizon = h * 0.68;
    cryptoState.coins.forEach((coin, idx) => {
      c.strokeStyle = coin.color;
      c.lineWidth = Math.max(1.5, Math.min(w, h) * 0.003);
      c.globalAlpha = 0.55;
      c.beginPath();
      for (let x = 0; x <= w; x += Math.max(12, w / 60)) {
        const y = horizon + Math.sin(x * 0.01 + t * (1.2 + idx * 0.3) + idx * 2) * (h * 0.04) + (idx - 1) * (h * 0.03);
        if (x === 0) c.moveTo(x, y);
        else c.lineTo(x, y);
      }
      c.stroke();
      c.globalAlpha = 1;
    });

    // Floating luminous coin orbs & live readouts
    cryptoState.coins.forEach((coin, idx) => {
      const cx = w * (0.23 + idx * 0.27);
      const cy = h * 0.4 + Math.sin(t * 0.9 + idx * 1.8) * (h * 0.025);
      const r = Math.min(w, h) * 0.085;

      const glow = c.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.8);
      glow.addColorStop(0, coin.color + "55");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = glow;
      c.beginPath(); c.arc(cx, cy, r * 1.8, 0, Math.PI * 2); c.fill();

      c.strokeStyle = coin.color;
      c.lineWidth = Math.max(1.5, r * 0.06);
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();

      c.fillStyle = "#f4f6fa";
      c.font = `600 ${Math.round(r * 0.55)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(coin.sym, cx, cy);

      const priceText = "$" + (coin.price >= 1000 ? Math.round(coin.price).toLocaleString("en-US") : coin.price.toFixed(1));
      c.fillStyle = "#eef2f7";
      c.font = `500 ${Math.round(r * 0.46)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      c.fillText(priceText, cx, cy + r * 1.55);

      const chg = (coin.change >= 0 ? "+" : "") + coin.change.toFixed(1) + "%";
      c.fillStyle = coin.change >= 0 ? "#4ade80" : "#f87171";
      c.font = `500 ${Math.round(r * 0.34)}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      c.fillText(chg, cx, cy + r * 2.15);
    });
  }

  window.ArtGallery = {
    SCENES: {
      "starry-sea": { title: "Звёздная ночь над морем", draw: drawStarrySea },
      "autumn-forest": { title: "Золотой осенний лес", draw: drawAutumnForest },
      "sakura-garden": { title: "Японский сад сакуры", draw: drawSakuraGarden },
      "aurora-fjord": { title: "Северное сияние над фьордом", draw: drawAuroraFjord },
      "mountain-dawn": { title: "Туманный горный рассвет", draw: drawMountainDawn },
      "rainy-tokyo": { title: "Ночной город в дожде", draw: drawRainyTokyo },
      "emerald-waterfall": { title: "Изумрудный водопад", draw: drawEmeraldWaterfall },
      "desert-dunes": { title: "Ночь в пустыне", draw: drawDesertDunes },
      "bamboo-mist": { title: "Бамбуковая роща в тумане", draw: drawBambooMist },
      "alpine-snow": { title: "Зимний альпийский вечер", draw: drawAlpineSnow },
      "ocean-sunset": { title: "Закат над океаном", draw: drawOceanSunset },
      "bioluminescent-bay": { title: "Биолюминесцентная бухта", draw: drawBioluminescentBay },
      "snow-digital-clock": { title: "Снежные цифры (часы)", draw: drawSnowDigitalClock },
      "snow-analog-clock": { title: "Снежные стрелки (часы)", draw: drawSnowAnalogClock },
      "bat-flock-clock": { title: "Летучие мыши (часы)", draw: drawBatFlockClock },
      "live-weather": { title: "Живая погода (Днепр)", draw: drawLiveWeather },
      "crypto-horizon": { title: "Крипто-пульс (BTC / ETH / SOL)", draw: drawCryptoHorizon }
    },
    getFrameMode() {
      try {
        const p = new URLSearchParams(window.location.search).get("frame");
        if (p === "none" || p === "ebony" || p === "walnut") return p;
      } catch (e) {}
      return "walnut";
    },
    mountFullscreen(canvas, mode) {
      const ctx = canvas.getContext("2d");
      const keys = Object.keys(this.SCENES);
      let idx = Math.max(0, keys.indexOf(mode));
      let nextIdx = null;
      let fadeAlpha = 0;
      let simTime = 0;
      let lastTs = 0;
      let width = window.innerWidth;
      let height = window.innerHeight;
      const frameMode = this.getFrameMode();

      function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(200, window.innerWidth);
        height = Math.max(150, window.innerHeight);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      window.addEventListener("resize", resize);
      resize();

      if (mode === "slideshow") {
        setInterval(() => {
          nextIdx = (idx + 1) % keys.length;
          fadeAlpha = 0.001;
        }, 45000);
      }

      const self = this;
      function loop(ts) {
        if (!lastTs) lastTs = ts;
        const dt = Math.min(0.1, (ts - lastTs) / 1000);
        lastTs = ts;
        simTime += dt;

        ctx.clearRect(0, 0, width, height);
        self.SCENES[keys[idx]].draw(ctx, width, height, simTime);

        if (nextIdx !== null) {
          fadeAlpha = Math.min(1, fadeAlpha + dt * 1.2);
          ctx.save();
          ctx.globalAlpha = fadeAlpha;
          self.SCENES[keys[nextIdx]].draw(ctx, width, height, simTime);
          ctx.restore();
          if (fadeAlpha >= 1) {
            idx = nextIdx;
            nextIdx = null;
            fadeAlpha = 0;
          }
        }

        drawFrameAndMat(ctx, width, height, frameMode);
        requestAnimationFrame(loop);
      }
      requestAnimationFrame(loop);
    },
    drawFrameAndMat
  };
})();
