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

  function drawFrameAndMat(c, w, h, frameMode) {
    if (frameMode === "none") return;

    const minDim = Math.min(w, h);
    if (frameMode === "ebony") {
      const frameW = Math.max(6, Math.round(minDim * 0.032));
      c.fillStyle = "#141416";
      c.fillRect(0, 0, w, frameW);
      c.fillRect(0, h - frameW, w, frameW);
      c.fillRect(0, 0, frameW, h);
      c.fillRect(w - frameW, 0, frameW, h);

      c.strokeStyle = "rgba(255, 255, 255, 0.07)";
      c.lineWidth = 1.5;
      c.strokeRect(frameW, frameW, w - frameW * 2, h - frameW * 2);

      c.strokeStyle = "rgba(0, 0, 0, 0.7)";
      c.lineWidth = Math.max(2, minDim * 0.004);
      c.strokeRect(frameW + 2, frameW + 2, w - (frameW + 2) * 2, h - (frameW + 2) * 2);
      return;
    }

    const frameW = Math.max(8, Math.round(minDim * 0.038));
    const matW = Math.max(6, Math.round(minDim * 0.03));
    const total = frameW + matW;

    c.fillStyle = "#191715";
    c.fillRect(frameW, frameW, w - frameW * 2, matW);
    c.fillRect(frameW, h - frameW - matW, w - frameW * 2, matW);
    c.fillRect(frameW, frameW, matW, h - frameW * 2);
    c.fillRect(w - frameW - matW, frameW, matW, h - frameW * 2);

    c.strokeStyle = "#3a2d1f";
    c.lineWidth = Math.max(1.5, minDim * 0.003);
    c.strokeRect(frameW, frameW, w - frameW * 2, h - frameW * 2);

    c.strokeStyle = "rgba(0, 0, 0, 0.65)";
    c.lineWidth = Math.max(2, minDim * 0.005);
    c.strokeRect(total - 1, total - 1, w - total * 2 + 2, h - total * 2 + 2);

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

    c.save();
    c.strokeStyle = "rgba(18, 10, 5, 0.28)";
    c.lineWidth = 1;
    for (let g = 1; g <= 3; g++) {
      const o = (frameW / 4) * g;
      c.strokeRect(o, o, w - o * 2, h - o * 2);
    }
    c.restore();

    c.strokeStyle = "rgba(0, 0, 0, 0.6)";
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(0, 0); c.lineTo(frameW, frameW);
    c.moveTo(w, 0); c.lineTo(w - frameW, frameW);
    c.moveTo(0, h); c.lineTo(frameW, h - frameW);
    c.moveTo(w, h); c.lineTo(w - frameW, h - frameW);
    c.stroke();
  }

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

  function drawRainyTokyo(c, w, h, t) {
    const horizon = h * 0.6;
    const sky = c.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#090814");
    sky.addColorStop(1, "#1c1532");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, horizon);

    for (let i = 0; i < 18; i++) {
      const bw = w * (0.045 + rand(i + 2) * 0.05);
      const bh = h * (0.16 + rand(i + 9) * 0.34);
      const bx = (i / 18) * w;
      const by = horizon - bh;
      c.fillStyle = i % 2 === 0 ? "#100d20" : "#16112b";
      c.fillRect(bx, by, bw + 2, bh);

      if (i % 3 === 0) {
        c.fillStyle = i % 6 === 0 ? "rgba(255, 65, 130, 0.72)" : "rgba(45, 225, 240, 0.7)";
        c.fillRect(bx + bw * 0.2, by + bh * 0.25, bw * 0.55, Math.max(3, h * 0.012));
      }
      c.fillStyle = "rgba(255, 215, 130, 0.35)";
      for (let wy = by + 12; wy < horizon - 12; wy += Math.max(10, h * 0.035)) {
        if (rand(i * 31 + wy) > 0.45) {
          c.fillRect(bx + bw * 0.25, wy, bw * 0.18, Math.max(3, h * 0.012));
        }
      }
    }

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

  function drawEmeraldWaterfall(c, w, h, t) {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1d4238");
    bg.addColorStop(0.5, "#112b26");
    bg.addColorStop(1, "#081715");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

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

    c.fillStyle = "#16241f";
    c.fillRect(0, h * 0.18, w * 0.38, h * 0.65);
    c.fillRect(w * 0.62, h * 0.16, w * 0.38, h * 0.67);

    const wfX = w * 0.38;
    const wfW = w * 0.24;
    const wfTop = h * 0.15;
    const wfBot = h * 0.78;
    const wfGrad = c.createLinearGradient(0, wfTop, 0, wfBot);
    wfGrad.addColorStop(0, "rgba(180, 240, 235, 0.75)");
    wfGrad.addColorStop(1, "rgba(235, 255, 252, 0.92)");
    c.fillStyle = wfGrad;
    c.fillRect(wfX, wfTop, wfW, wfBot - wfTop);

    c.fillStyle = "rgba(255, 255, 255, 0.45)";
    for (let i = 0; i < 18; i++) {
      const sx = wfX + (i / 18) * wfW;
      const sy = wfTop + ((t * h * (0.45 + rand(i) * 0.3) + rand(i + 5) * h) % (wfBot - wfTop - 20));
      c.fillRect(sx, sy, Math.max(2, wfW * 0.03), Math.max(12, h * 0.08));
    }

    const pool = c.createLinearGradient(0, wfBot, 0, h);
    pool.addColorStop(0, "#1a5c54");
    pool.addColorStop(1, "#092422");
    c.fillStyle = pool;
    c.fillRect(0, wfBot, w, h - wfBot);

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

  function drawDesertDunes(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, "#070b1a");
    sky.addColorStop(0.6, "#1b2447");
    sky.addColorStop(1, "#4e3959");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    for (let i = 0; i < 80; i++) {
      const sx = rand(i + 15) * w;
      const sy = rand(i + 45) * h * 0.6;
      const p = 0.4 + 0.6 * Math.sin(t * 1.4 + i);
      c.fillStyle = `rgba(255, 244, 220, ${p})`;
      c.fillRect(sx, sy, 1.8, 1.8);
    }

    c.fillStyle = "rgba(255, 232, 185, 0.88)";
    c.beginPath();
    c.arc(w * 0.28, h * 0.25, Math.min(w, h) * 0.045, 0, Math.PI * 2);
    c.fill();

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

    particles.forEach((p, i) => {
      if (i > 50) return;
      const sx = ((p.x * w + t * w * 0.06) % (w + 40)) - 20;
      const sy = h * (0.65 + p.y * 0.3) + Math.sin(t + p.phase) * 4;
      c.fillStyle = "rgba(240, 210, 185, 0.22)";
      c.fillRect(sx, sy, Math.max(4, w * 0.012), 1.5);
    });
  }

  function drawBambooMist(c, w, h, t) {
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#1c2b24");
    bg.addColorStop(0.55, "#2f473a");
    bg.addColorStop(1, "#101a15");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const mist = c.createRadialGradient(w * 0.5, h * 0.4, 20, w * 0.5, h * 0.4, Math.max(w, h) * 0.6);
    mist.addColorStop(0, "rgba(215, 235, 220, 0.24)");
    mist.addColorStop(1, "rgba(215, 235, 220, 0)");
    c.fillStyle = mist;
    c.fillRect(0, 0, w, h);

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

  function drawAlpineSnow(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h * 0.68);
    sky.addColorStop(0, "#101b33");
    sky.addColorStop(0.65, "#364b75");
    sky.addColorStop(1, "#827894");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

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

    const snow = c.createLinearGradient(0, h * 0.7, 0, h);
    snow.addColorStop(0, "#aebfd6");
    snow.addColorStop(1, "#5c6f8c");
    c.fillStyle = snow;
    c.fillRect(0, h * 0.74, w, h * 0.26);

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

  const textSampleCanvas = document.createElement("canvas");
  const textSampleCtx = textSampleCanvas.getContext("2d", { willReadFrequently: true });
  function sampleTextPoints(text, w, h, step) {
    const sw = 320;
    const sh = 140;
    if (textSampleCanvas.width !== sw) textSampleCanvas.width = sw;
    if (textSampleCanvas.height !== sh) textSampleCanvas.height = sh;
    textSampleCtx.clearRect(0, 0, sw, sh);
    textSampleCtx.fillStyle = "#fff";
    textSampleCtx.font = "bold 92px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif";
    textSampleCtx.textAlign = "center";
    textSampleCtx.textBaseline = "middle";
    textSampleCtx.fillText(text, sw / 2, sh / 2);
    const data = textSampleCtx.getImageData(0, 0, sw, sh).data;
    const pts = [];
    const scaleX = (w * 0.72) / sw;
    const scaleY = (h * 0.45) / sh;
    const scale = Math.min(scaleX, scaleY);
    const offsetX = w / 2 - (sw * scale) / 2;
    const offsetY = h * 0.45 - (sh * scale) / 2;
    for (let y = 0; y < sh; y += step) {
      for (let x = 0; x < sw; x += step) {
        if (data[(y * sw + x) * 4 + 3] > 128) {
          pts.push({ x: offsetX + x * scale, y: offsetY + y * scale });
        }
      }
    }
    return pts;
  }

  const snowClockState = {
    lastKey: "",
    lastW: 0,
    lastH: 0,
    settled: [],
    falling: Array.from({ length: 140 }, (_, i) => ({
      x: rand(i + 10),
      y: rand(i + 50),
      vy: 0.05 + rand(i + 90) * 0.06,
      r: 1.2 + rand(i + 130) * 2.0,
      phase: rand(i + 170) * 6.28
    })),
    shedding: []
  };

  function drawSnowDigitalClock(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#070f1f");
    sky.addColorStop(0.65, "#152642");
    sky.addColorStop(1, "#223452");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    c.fillStyle = "#c9d9eb";
    c.beginPath();
    c.moveTo(0, h * 0.86);
    c.quadraticCurveTo(w * 0.5, h * 0.8, w, h * 0.87);
    c.lineTo(w, h);
    c.lineTo(0, h);
    c.closePath();
    c.fill();

    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    if (timeStr !== snowClockState.lastKey || Math.abs(w - snowClockState.lastW) > 12 || Math.abs(h - snowClockState.lastH) > 12) {
      if (snowClockState.lastKey && snowClockState.lastKey !== timeStr) {
        snowClockState.settled.forEach((f) => {
          if (snowClockState.shedding.length < 400) {
            snowClockState.shedding.push({
              x: f.x, y: f.y, vx: (Math.random() - 0.5) * 40, vy: 20 + Math.random() * 60, r: f.r, life: 1.0
            });
          }
        });
      }
      snowClockState.lastKey = timeStr;
      snowClockState.lastW = w;
      snowClockState.lastH = h;
      const pts = sampleTextPoints(timeStr, w, h, w < 450 ? 6 : 4);
      snowClockState.settled = pts.map((pt, idx) => ({
        x: pt.x + (rand(idx + 3) - 0.5) * 2,
        y: pt.y - h * (0.05 + rand(idx + 9) * 0.35),
        tx: pt.x,
        ty: pt.y,
        r: Math.max(1.2, Math.min(w, h) * 0.0036),
        settled: false
      }));
    }

    c.fillStyle = "rgba(180, 210, 240, 0.06)";
    c.font = `bold ${Math.round(Math.min(w * 0.2, h * 0.36))}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(timeStr, w / 2, h * 0.45);

    c.fillStyle = "rgba(242, 248, 255, 0.94)";
    snowClockState.settled.forEach((f) => {
      if (!f.settled) {
        f.y += (f.ty - f.y) * 0.08 + 1.1;
        if (f.y >= f.ty) { f.y = f.ty; f.settled = true; }
      }
      c.beginPath(); c.arc(f.x, f.y, f.r, 0, Math.PI * 2); c.fill();
    });

    for (let i = snowClockState.shedding.length - 1; i >= 0; i--) {
      const s = snowClockState.shedding[i];
      s.x += s.vx * 0.016;
      s.vy += 4.5;
      s.y += s.vy * 0.016;
      s.life -= 0.008;
      if (s.y > h * 0.88 || s.life <= 0) {
        snowClockState.shedding.splice(i, 1);
      } else {
        c.fillStyle = `rgba(235, 245, 255, ${Math.max(0, s.life)})`;
        c.beginPath(); c.arc(s.x, s.y, s.r, 0, Math.PI * 2); c.fill();
      }
    }

    c.fillStyle = "rgba(255, 255, 255, 0.65)";
    snowClockState.falling.forEach((p) => {
      const fx = ((p.x * w + Math.sin(t + p.phase) * 22) % w + w) % w;
      const fy = ((p.y * h + t * p.vy * h) % h);
      c.beginPath(); c.arc(fx, fy, Math.max(1, Math.min(w, h) * 0.0022 * p.r), 0, Math.PI * 2); c.fill();
    });
  }

  const analogSnowFlakes = Array.from({ length: 90 }, (_, i) => ({
    hand: i % 3 === 0 ? "h" : "m",
    pos: 0.15 + rand(i + 20) * 0.8,
    size: 1.4 + rand(i + 40) * 1.8,
    falling: false,
    x: 0, y: 0, vy: 0
  }));

  function drawSnowAnalogClock(c, w, h, t) {
    const bg = c.createRadialGradient(w * 0.5, h * 0.5, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.7);
    bg.addColorStop(0, "#1c283d");
    bg.addColorStop(1, "#090d16");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;
    const radius = Math.min(w, h) * 0.34;

    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const r1 = radius * 0.88;
      const r2 = radius * (i % 3 === 0 ? 0.98 : 0.94);
      c.strokeStyle = i % 3 === 0 ? "rgba(220, 235, 255, 0.75)" : "rgba(180, 205, 235, 0.35)";
      c.lineWidth = i % 3 === 0 ? Math.max(2, radius * 0.02) : Math.max(1, radius * 0.01);
      c.beginPath();
      c.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      c.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
      c.stroke();
    }

    const now = new Date();
    const sec = now.getSeconds() + now.getMilliseconds() / 1000;
    const min = now.getMinutes() + sec / 60;
    const hr = (now.getHours() % 12) + min / 60;

    const aHr = (hr / 12) * Math.PI * 2 - Math.PI / 2;
    const aMin = (min / 60) * Math.PI * 2 - Math.PI / 2;
    const aSec = (sec / 60) * Math.PI * 2 - Math.PI / 2;

    function drawHand(angle, len, widthPx, color) {
      c.strokeStyle = color;
      c.lineWidth = widthPx;
      c.lineCap = "round";
      c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len); c.stroke();
    }

    drawHand(aHr, radius * 0.54, Math.max(4, radius * 0.045), "#cfdbe8");
    drawHand(aMin, radius * 0.78, Math.max(3, radius * 0.03), "#e8f1fa");
    drawHand(aSec, radius * 0.86, Math.max(1.5, radius * 0.012), "#7ab8ff");

    c.fillStyle = "#e8f1fa";
    c.beginPath(); c.arc(cx, cy, Math.max(4, radius * 0.035), 0, Math.PI * 2); c.fill();

    analogSnowFlakes.forEach((f) => {
      const angle = f.hand === "h" ? aHr : aMin;
      const len = f.hand === "h" ? radius * 0.54 : radius * 0.78;
      if (!f.falling) {
        f.x = cx + Math.cos(angle) * (len * f.pos);
        f.y = cy + Math.sin(angle) * (len * f.pos) - 2;
        if (Math.sin(angle) > 0.45 && Math.random() < 0.03) {
          f.falling = true; f.vy = 20;
        }
      } else {
        f.vy += 3.5;
        f.y += f.vy * 0.016;
        f.x += Math.sin(t * 2 + f.pos * 10) * 0.4;
        if (f.y > h) { f.falling = false; f.pos = 0.15 + Math.random() * 0.8; }
      }
      c.fillStyle = "rgba(245, 250, 255, 0.9)";
      c.beginPath(); c.arc(f.x, f.y, Math.max(1.2, radius * 0.012 * f.size), 0, Math.PI * 2); c.fill();
    });

    c.fillStyle = "rgba(255, 255, 255, 0.45)";
    particles.slice(0, 70).forEach((p) => {
      const fx = ((p.x * w + Math.sin(t + p.phase) * 18) % w + w) % w;
      const fy = ((p.y * h + t * p.vy * h * 0.7) % h);
      c.beginPath(); c.arc(fx, fy, Math.max(1, Math.min(w, h) * 0.002 * p.size), 0, Math.PI * 2); c.fill();
    });
  }

  const batClockState = {
    lastKey: "", lastW: 0, lastH: 0,
    bats: Array.from({ length: 190 }, (_, i) => ({
      x: rand(i + 1) * 1000, y: rand(i + 99) * 600, tx: 500, ty: 300, wingPhase: rand(i + 300) * 6.28, roam: false
    }))
  };

  function drawBatFlockClock(c, w, h, t) {
    const sky = c.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, "#12081c");
    sky.addColorStop(0.55, "#3a1638");
    sky.addColorStop(1, "#140914");
    c.fillStyle = sky;
    c.fillRect(0, 0, w, h);

    const mx = w * 0.5;
    const my = h * 0.46;
    const mr = Math.min(w, h) * 0.25;
    const glow = c.createRadialGradient(mx, my, mr * 0.2, mx, my, mr * 1.7);
    glow.addColorStop(0, "rgba(255, 215, 175, 0.92)");
    glow.addColorStop(0.5, "rgba(225, 110, 120, 0.32)");
    glow.addColorStop(1, "rgba(58, 22, 56, 0)");
    c.fillStyle = glow;
    c.beginPath(); c.arc(mx, my, mr * 1.7, 0, Math.PI * 2); c.fill();

    c.fillStyle = "rgba(255, 230, 195, 0.92)";
    c.beginPath(); c.arc(mx, my, mr * 0.72, 0, Math.PI * 2); c.fill();

    c.fillStyle = "#0a050d";
    c.beginPath();
    c.moveTo(0, h * 0.85);
    c.quadraticCurveTo(w * 0.25, h * 0.76, w * 0.55, h * 0.84);
    c.quadraticCurveTo(w * 0.82, h * 0.78, w, h * 0.86);
    c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();

    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");

    if (timeStr !== batClockState.lastKey || Math.abs(w - batClockState.lastW) > 15 || Math.abs(h - batClockState.lastH) > 15) {
      batClockState.lastKey = timeStr;
      batClockState.lastW = w;
      batClockState.lastH = h;
      const pts = sampleTextPoints(timeStr, w, h, w < 450 ? 7 : 5);
      batClockState.bats.forEach((b, idx) => {
        if (pts.length > 0 && idx < Math.min(batClockState.bats.length - 15, pts.length)) {
          const p = pts[Math.floor((idx / Math.min(batClockState.bats.length - 15, pts.length)) * pts.length)];
          b.tx = p.x; b.ty = p.y; b.roam = false;
        } else {
          b.roam = true;
        }
      });
    }

    c.strokeStyle = "#120816";
    c.lineWidth = Math.max(1.6, Math.min(w, h) * 0.003);
    const wing = Math.max(4, Math.min(w, h) * 0.0085);

    batClockState.bats.forEach((b, idx) => {
      if (b.roam) {
        b.tx = ((rand(idx + 5) * 0.8 + 0.1) * w) + Math.sin(t * 0.8 + idx) * (w * 0.15);
        b.ty = ((rand(idx + 17) * 0.5 + 0.15) * h) + Math.cos(t * 0.9 + idx) * (h * 0.12);
      }
      b.x += (b.tx + Math.sin(t * 3 + idx) * 2.5 - b.x) * 0.08;
      b.y += (b.ty + Math.cos(t * 2.7 + idx) * 2.5 - b.y) * 0.08;

      const flap = Math.sin(t * 11 + b.wingPhase) * (wing * 0.55);
      c.beginPath();
      c.moveTo(b.x - wing, b.y + flap);
      c.quadraticCurveTo(b.x - wing * 0.4, b.y - wing * 0.4, b.x, b.y);
      c.quadraticCurveTo(b.x + wing * 0.4, b.y - wing * 0.4, b.x + wing, b.y + flap);
      c.stroke();
    });
  }

  const weatherState = { fetchedAt: 0, temp: -2, code: 71, wind: 12, isDay: 0, loading: false };
  async function fetchLiveWeather() {
    const now = Date.now();
    if (weatherState.loading || now - weatherState.fetchedAt < 900000) return;
    weatherState.loading = true;
    try {
      const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=48.4647&longitude=35.0462&current=temperature_2m,weather_code,wind_speed_10m,is_day");
      const d = await r.json();
      if (d && d.current) {
        weatherState.temp = Math.round(d.current.temperature_2m);
        weatherState.code = d.current.weather_code;
        weatherState.wind = Math.round(d.current.wind_speed_10m);
        weatherState.isDay = d.current.is_day;
        weatherState.fetchedAt = Date.now();
      }
    } catch (e) {} finally {
      weatherState.loading = false;
    }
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
      sky.addColorStop(0, "#1c4a78"); sky.addColorStop(0.65, "#4c82ad"); sky.addColorStop(1, "#8bb5cf");
    } else {
      sky.addColorStop(0, "#081021"); sky.addColorStop(0.65, "#172947"); sky.addColorStop(1, "#2a3c59");
    }
    c.fillStyle = sky; c.fillRect(0, 0, w, h);

    c.fillStyle = isDay ? "rgba(255, 240, 180, 0.9)" : "rgba(235, 244, 255, 0.85)";
    c.beginPath(); c.arc(w * 0.76, h * 0.28, Math.min(w, h) * 0.065, 0, Math.PI * 2); c.fill();

    for (let i = 0; i < 6; i++) {
      const cx = ((w * (0.1 + i * 0.2) + t * (8 + weatherState.wind * 0.6)) % (w + 180)) - 90;
      const cy = h * (0.22 + (i % 3) * 0.09);
      c.fillStyle = isDay ? "rgba(255, 255, 255, 0.25)" : "rgba(180, 200, 230, 0.14)";
      c.beginPath(); c.ellipse(cx, cy, w * 0.12, h * 0.045, 0, 0, Math.PI * 2); c.fill();
    }

    c.fillStyle = isDay ? "#1f3d38" : "#0b1524";
    c.beginPath();
    c.moveTo(0, h * 0.78);
    c.quadraticCurveTo(w * 0.3, h * 0.68, w * 0.6, h * 0.76);
    c.quadraticCurveTo(w * 0.85, h * 0.7, w, h * 0.78);
    c.lineTo(w, h); c.lineTo(0, h); c.closePath(); c.fill();

    if (isRain) {
      c.strokeStyle = "rgba(190, 220, 255, 0.4)"; c.lineWidth = 1.2;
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

    const tempStr = (weatherState.temp > 0 ? "+" : "") + weatherState.temp + "°";
    c.fillStyle = "rgba(255, 252, 245, 0.92)";
    c.font = `300 ${Math.round(Math.min(w, h) * 0.2)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    c.textAlign = "left"; c.textBaseline = "bottom";
    c.fillText(tempStr, w * 0.09, h * 0.86);

    c.fillStyle = "rgba(230, 238, 248, 0.76)";
    c.font = `400 ${Math.round(Math.min(w, h) * 0.045)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
    c.fillText(`${weatherLabel(weatherState.code)}  •  Ветер ${weatherState.wind} км/ч`, w * 0.095, h * 0.91);
  }

  const cryptoState = {
    fetchedAt: 0, loading: false,
    coins: [
      { sym: "BTC", price: 98420, change: 2.4, color: "#f7931a" },
      { sym: "ETH", price: 3680, change: 1.8, color: "#627eea" },
      { sym: "SOL", price: 228, change: -0.9, color: "#14f195" }
    ]
  };

  async function fetchCrypto() {
    const now = Date.now();
    if (cryptoState.loading || now - cryptoState.fetchedAt < 60000) return;
    cryptoState.loading = true;
    try {
      const r = await fetch("https://api.binance.com/api/v3/ticker/24hr?symbols=%5B%22BTCUSDT%22,%22ETHUSDT%22,%22SOLUSDT%22%5D");
      const arr = await r.json();
      if (Array.isArray(arr)) {
        arr.forEach((item) => {
          const sym = item.symbol.replace("USDT", "");
          const target = cryptoState.coins.find((c) => c.sym === sym);
          if (target) { target.price = Number(item.lastPrice); target.change = Number(item.priceChangePercent); }
        });
        cryptoState.fetchedAt = Date.now();
      }
    } catch (e) {} finally {
      cryptoState.loading = false;
    }
  }

  function drawCryptoHorizon(c, w, h, t) {
    fetchCrypto();
    const bg = c.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#050711"); bg.addColorStop(0.58, "#121029"); bg.addColorStop(1, "#060812");
    c.fillStyle = bg; c.fillRect(0, 0, w, h);

    for (let i = 0; i < 60; i++) {
      const sx = rand(i + 8) * w;
      const sy = rand(i + 48) * h * 0.65;
      c.fillStyle = `rgba(210, 225, 255, ${0.3 + 0.5 * Math.sin(t + i)})`;
      c.fillRect(sx, sy, 1.5, 1.5);
    }

    const horizon = h * 0.68;
    cryptoState.coins.forEach((coin, idx) => {
      c.strokeStyle = coin.color;
      c.lineWidth = Math.max(1.5, Math.min(w, h) * 0.003);
      c.globalAlpha = 0.55;
      c.beginPath();
      for (let x = 0; x <= w; x += Math.max(12, w / 60)) {
        const y = horizon + Math.sin(x * 0.01 + t * (1.2 + idx * 0.3) + idx * 2) * (h * 0.04) + (idx - 1) * (h * 0.03);
        if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
      }
      c.stroke(); c.globalAlpha = 1;
    });

    cryptoState.coins.forEach((coin, idx) => {
      const cx = w * (0.23 + idx * 0.27);
      const cy = h * 0.4 + Math.sin(t * 0.9 + idx * 1.8) * (h * 0.025);
      const r = Math.min(w, h) * 0.085;

      const glow = c.createRadialGradient(cx, cy, r * 0.2, cx, cy, r * 1.8);
      glow.addColorStop(0, coin.color + "55"); glow.addColorStop(1, "rgba(0,0,0,0)");
      c.fillStyle = glow; c.beginPath(); c.arc(cx, cy, r * 1.8, 0, Math.PI * 2); c.fill();

      c.strokeStyle = coin.color; c.lineWidth = Math.max(1.5, r * 0.06);
      c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();

      c.fillStyle = "#f4f6fa";
      c.font = `600 ${Math.round(r * 0.55)}px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif`;
      c.textAlign = "center"; c.textBaseline = "middle";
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
      "snow-digital-clock": { title: "Снежные цифры (часы)", draw: drawSnowDigitalClock },
      "snow-analog-clock": { title: "Снежные стрелки (часы)", draw: drawSnowAnalogClock },
      "bat-flock-clock": { title: "Летучие мыши (часы)", draw: drawBatFlockClock },
      "live-weather": { title: "Живая погода (Днепр)", draw: drawLiveWeather },
      "crypto-horizon": { title: "Крипто-пульс (BTC / ETH / SOL)", draw: drawCryptoHorizon },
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
      "bioluminescent-bay": { title: "Биолюминесцентная бухта", draw: drawBioluminescentBay }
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
