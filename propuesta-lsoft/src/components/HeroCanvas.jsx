import React, { useEffect, useRef } from 'react';

/**
 * Fondo animado interactivo LSOFT (Hero y bandas oscuras):
 * - Red de constelación conectada a todo lo ancho (inspirada en ideatech.cl)
 * - Campo de ondas 3D en perspectiva con crestas luminosas (inspirado en dsac.ai)
 * - Física spring suave frente al cursor, pausa automática fuera de viewport y reduced-motion.
 */
export default function HeroCanvas({ paused = false, mode = 'full' }) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReduced = reduceQuery.matches;
    let inView = true;
    let tabVisible = !document.hidden;
    let rafId = 0;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = {
      targetX: 0,
      targetY: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      active: false,
    };

    const floatingNodes = [];
    const getNodeCount = (w) => {
      if (mode === 'network') return w < 700 ? 24 : 44;
      return w < 700 ? 30 : 58;
    };

    const initFloating = () => {
      floatingNodes.length = 0;
      const count = getNodeCount(width);
      for (let i = 0; i < count; i++) {
        floatingNodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.36,
          vy: (Math.random() - 0.5) * 0.28,
          r: 1.5 + Math.random() * 2.1,
          cyan: i % 2 === 0,
        });
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(1, Math.floor(rect?.height || 780));
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initFloating();
    };

    resize();

    let time = 14.5;

    const drawFrame = (dt) => {
      ctx.clearRect(0, 0, width, height);

      // Interpolación spring para movimiento orgánico con inercia
      const stiffness = 0.05;
      const damping = 0.84;
      pointer.vx = (pointer.vx + (pointer.targetX - pointer.x) * stiffness) * damping;
      pointer.vy = (pointer.vy + (pointer.targetY - pointer.y) * stiffness) * damping;
      pointer.x += pointer.vx;
      pointer.y += pointer.vy;

      // 1. Halos atmosféricos luminosos LSOFT
      const glowRight = ctx.createRadialGradient(
        width * (0.76 + pointer.x * 0.05),
        height * (0.36 + pointer.y * 0.05),
        20,
        width * 0.76,
        height * 0.38,
        Math.max(width, height) * 0.62
      );
      glowRight.addColorStop(0, 'rgba(0, 196, 235, 0.24)');
      glowRight.addColorStop(0.45, 'rgba(11, 101, 194, 0.18)');
      glowRight.addColorStop(1, 'rgba(6, 20, 38, 0)');
      ctx.fillStyle = glowRight;
      ctx.fillRect(0, 0, width, height);

      const glowLeft = ctx.createRadialGradient(
        width * (0.14 - pointer.x * 0.03),
        height * 0.22,
        10,
        width * 0.14,
        height * 0.22,
        width * 0.5
      );
      glowLeft.addColorStop(0, 'rgba(11, 101, 194, 0.26)');
      glowLeft.addColorStop(1, 'rgba(6, 20, 38, 0)');
      ctx.fillStyle = glowLeft;
      ctx.fillRect(0, 0, width, height);

      // 2. Red de constelación conectada (ideatech.cl evolucionado)
      const linkDist = Math.min(210, Math.max(135, width * 0.13));
      for (let i = 0; i < floatingNodes.length; i++) {
        const n = floatingNodes[i];
        if (dt > 0) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -10) n.x = width + 10;
          if (n.x > width + 10) n.x = -10;
          if (n.y < -10) n.y = height + 10;
          if (n.y > height + 10) n.y = -10;
        }

        const px = n.x + pointer.x * 18;
        const py = n.y + pointer.y * 12;

        for (let j = i + 1; j < floatingNodes.length; j++) {
          const m = floatingNodes[j];
          const mx = m.x + pointer.x * 18;
          const my = m.y + pointer.y * 12;
          const dist = Math.hypot(px - mx, py - my);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.32;
            ctx.strokeStyle = `rgba(32, 174, 232, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.05;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        // Halo suave del nodo
        ctx.fillStyle = n.cyan ? 'rgba(0, 205, 240, 0.22)' : 'rgba(26, 138, 235, 0.18)';
        ctx.beginPath();
        ctx.arc(px, py, n.r * 2.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = n.cyan ? 'rgba(72, 226, 252, 0.85)' : 'rgba(76, 168, 248, 0.72)';
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (mode === 'network') return;

      // 3. Campo de ondas 3D en perspectiva a todo el ancho (dsac.ai evolucionado)
      const cols = width < 700 ? 26 : 46;
      const rows = width < 700 ? 14 : 20;
      const fov = 540;
      const cameraY = 165 + pointer.y * 26;
      const horizonY = height * 0.5;
      const spreadX = Math.max(58, width / 22);
      const spreadZ = 44;

      const projected = [];

      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
          const worldX = (c - (cols - 1) / 2) * spreadX + pointer.x * 42;
          const worldZ = 130 + r * spreadZ;

          const waveA = Math.sin(c * 0.24 + time * 1.2) * 28;
          const waveB = Math.cos(r * 0.32 - time * 0.96) * 22;
          const ripple = pointer.active
            ? Math.sin(
                Math.hypot(c - cols * (0.5 + pointer.x * 0.35), r - 5) * 0.45 - time * 2.2
              ) * 12
            : 0;

          const worldY = cameraY + waveA + waveB + ripple;
          const scale = fov / (fov + worldZ);

          const screenX = width * 0.5 + worldX * scale;
          const screenY = horizonY + worldY * scale;

          rowArr.push({
            x: screenX,
            y: screenY,
            scale,
            elev: waveA + waveB,
          });
        }
        projected.push(rowArr);
      }

      // Malla de líneas de onda
      for (let r = 0; r < rows; r++) {
        const depthAlpha = (1 - r / rows) * 0.36;
        ctx.strokeStyle = `rgba(18, 128, 224, ${depthAlpha.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const pt = projected[r][c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      for (let c = 0; c < cols; c += 2) {
        ctx.strokeStyle = 'rgba(0, 196, 232, 0.16)';
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const pt = projected[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Partículas luminosas sobre la topología de onda
      for (let r = 0; r < rows; r++) {
        const fade = 1 - r / (rows + 2);
        for (let c = 0; c < cols; c++) {
          const pt = projected[r][c];
          if (pt.x < -24 || pt.x > width + 24) continue;
          const crest = (pt.elev + 50) / 100; // 0..1
          const radius = Math.max(1.2, (1.8 + crest * 2.3) * pt.scale * 1.4);
          const alpha = Math.min(0.95, (0.34 + crest * 0.65) * fade);

          if (crest > 0.62 && r < 10) {
            ctx.fillStyle = `rgba(0, 212, 245, ${(alpha * 0.25).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, radius * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle =
            crest > 0.52
              ? `rgba(56, 224, 250, ${alpha.toFixed(3)})`
              : `rgba(46, 152, 240, ${alpha.toFixed(3)})`;

          ctx.beginPath();
          ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let lastTs = performance.now();

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (!isReduced && !pausedRef.current && inView && tabVisible) {
        time += dt * 1.05;
        drawFrame(dt);
      }
      rafId = requestAnimationFrame(loop);
    };

    drawFrame(0);
    rafId = requestAnimationFrame(loop);

    const onPointerMove = (e) => {
      if (isReduced) return;
      const rect = canvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      pointer.targetX = Math.max(-1, Math.min(1, nx));
      pointer.targetY = Math.max(-1, Math.min(1, ny));
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
      pointer.active = false;
    };

    const onVisibility = () => {
      tabVisible = !document.hidden;
      lastTs = performance.now();
    };

    const onReducedChange = (e) => {
      isReduced = e.matches;
      drawFrame(0);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          inView = entries[0].isIntersecting;
          lastTs = performance.now();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    const hostEl = canvas.parentElement;
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVisibility);
    reduceQuery.addEventListener('change', onReducedChange);
    if (hostEl) {
      hostEl.addEventListener('pointermove', onPointerMove, { passive: true });
      hostEl.addEventListener('pointerleave', onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduceQuery.removeEventListener('change', onReducedChange);
      if (hostEl) {
        hostEl.removeEventListener('pointermove', onPointerMove);
        hostEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [mode]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
