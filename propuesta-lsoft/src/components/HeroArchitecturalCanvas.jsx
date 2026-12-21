import React, { useEffect, useRef } from 'react';

/**
 * Fondo animado del Hero (visible y continuo, de borde a borde):
 *  - Olas translúcidas azul cobalto / cian que fluyen en capas (parallax de velocidades)
 *  - Cintas Guilloché finas que ondulan por encima
 *  - Constelación de nodos conectados que derivan lentamente
 *  - Respuesta suave (spring) al puntero
 * Con "reducir movimiento" activo NO se detiene: continúa a ~25% de velocidad, sin respuesta al puntero.
 */
export default function HeroArchitecturalCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduced = reduceQuery.matches;
    let inView = true;
    let tabVisible = !document.hidden;
    let rafId = 0;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const pointer = { tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0 };
    const nodes = [];

    const initNodes = () => {
      nodes.length = 0;
      const count = width < 700 ? 26 : 54;
      for (let i = 0; i < count; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.4,
          r: 1.4 + Math.random() * 1.8,
          cyan: i % 2 === 0,
        });
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect?.width || window.innerWidth));
      height = Math.max(1, Math.floor(rect?.height || 820));
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
    };

    resize();
    let time = 3.1;

    // Capas de olas: [posición vertical, amplitud, frecuencia, velocidad, color relleno, color línea]
    const waves = [
      { y: 0.46, amp: 34, freq: 1.5, speed: 0.55, fill: [11, 101, 194, 0.1], line: [11, 101, 194, 0.34] },
      { y: 0.55, amp: 42, freq: 1.1, speed: -0.42, fill: [0, 183, 216, 0.1], line: [0, 168, 204, 0.34] },
      { y: 0.64, amp: 30, freq: 1.9, speed: 0.78, fill: [7, 46, 92, 0.09], line: [10, 68, 136, 0.3] },
      { y: 0.73, amp: 24, freq: 2.4, speed: -0.62, fill: [21, 163, 136, 0.08], line: [21, 163, 136, 0.28] },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.vx = (pointer.vx + (pointer.tx - pointer.x) * 0.045) * 0.85;
      pointer.vy = (pointer.vy + (pointer.ty - pointer.y) * 0.045) * 0.85;
      pointer.x += pointer.vx;
      pointer.y += pointer.vy;

      // 1) Luces atmosféricas que derivan lentamente
      const gx1 = width * (0.2 + Math.sin(time * 0.35) * 0.08 + pointer.x * 0.04);
      const gy1 = height * (0.38 + Math.cos(time * 0.3) * 0.06);
      const g1 = ctx.createRadialGradient(gx1, gy1, 10, gx1, gy1, width * 0.42);
      g1.addColorStop(0, 'rgba(11, 101, 194, 0.16)');
      g1.addColorStop(1, 'rgba(248, 249, 251, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const gx2 = width * (0.82 + Math.cos(time * 0.32) * 0.08 - pointer.x * 0.04);
      const gy2 = height * (0.5 + Math.sin(time * 0.28) * 0.07);
      const g2 = ctx.createRadialGradient(gx2, gy2, 10, gx2, gy2, width * 0.42);
      g2.addColorStop(0, 'rgba(0, 183, 216, 0.17)');
      g2.addColorStop(1, 'rgba(248, 249, 251, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // 2) Olas translúcidas en capas, de borde a borde
      const steps = Math.max(40, Math.floor(width / 18));
      waves.forEach((w, wi) => {
        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const y =
            height * w.y +
            Math.sin(u * Math.PI * 2 * w.freq + time * w.speed * 2.2 + wi) * w.amp +
            Math.sin(u * Math.PI * 2 * (w.freq * 0.5) - time * w.speed * 1.4) * (w.amp * 0.45) +
            pointer.y * 14;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        // Línea superior de la ola
        ctx.strokeStyle = `rgba(${w.line[0]}, ${w.line[1]}, ${w.line[2]}, ${w.line[3]})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Relleno hasta el borde inferior
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        const grad = ctx.createLinearGradient(0, height * w.y - w.amp, 0, height);
        grad.addColorStop(0, `rgba(${w.fill[0]}, ${w.fill[1]}, ${w.fill[2]}, ${w.fill[3]})`);
        grad.addColorStop(1, `rgba(${w.fill[0]}, ${w.fill[1]}, ${w.fill[2]}, 0)`);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // 3) Cintas Guilloché finas que ondulan en la mitad superior
      const ribbons = 14;
      const rSteps = Math.max(50, Math.floor(width / 14));
      for (let i = 0; i < ribbons; i++) {
        const t = i / (ribbons - 1);
        const baseY = height * (0.06 + t * 0.52);
        ctx.beginPath();
        for (let s = 0; s <= rSteps; s++) {
          const u = s / rSteps;
          const x = u * width;
          const y =
            baseY +
            Math.sin(u * Math.PI * 3.4 + time * 1.1 + t * 2.4 + pointer.x * 0.8) * (16 + t * 14) +
            Math.cos(u * Math.PI * 6.2 - time * 0.8 + t * 1.7) * 7;
          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const a = 0.1 + Math.sin(t * Math.PI) * 0.1;
        ctx.strokeStyle =
          i % 3 === 0 ? `rgba(0, 168, 204, ${a.toFixed(3)})` : `rgba(11, 101, 194, ${a.toFixed(3)})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }

      // 4) Constelación de nodos conectados que derivan
      const linkDist = Math.min(190, Math.max(120, width * 0.12));
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx * (reduced ? 0.25 : 1);
        n.y += n.vy * (reduced ? 0.25 : 1);
        if (n.x < -10) n.x = width + 10;
        if (n.x > width + 10) n.x = -10;
        if (n.y < -10) n.y = height + 10;
        if (n.y > height + 10) n.y = -10;

        const px = n.x + pointer.x * 16;
        const py = n.y + pointer.y * 10;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const mx = m.x + pointer.x * 16;
          const my = m.y + pointer.y * 10;
          const dist = Math.hypot(px - mx, py - my);
          if (dist < linkDist) {
            const al = (1 - dist / linkDist) * 0.3;
            ctx.strokeStyle = `rgba(22, 130, 210, ${al.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.cyan ? 'rgba(0, 183, 216, 0.2)' : 'rgba(11, 101, 194, 0.16)';
        ctx.beginPath();
        ctx.arc(px, py, n.r * 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = n.cyan ? 'rgba(0, 168, 204, 0.85)' : 'rgba(11, 101, 194, 0.75)';
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5) Zona serena tras el titular para mantener la legibilidad
      const cx = width * 0.5;
      const cy = height * 0.27;
      const calm = ctx.createRadialGradient(cx, cy, 30, cx, cy, Math.min(width * 0.36, 440));
      calm.addColorStop(0, 'rgba(248, 249, 251, 0.82)');
      calm.addColorStop(0.65, 'rgba(248, 249, 251, 0.4)');
      calm.addColorStop(1, 'rgba(248, 249, 251, 0)');
      ctx.fillStyle = calm;
      ctx.fillRect(0, 0, width, height);
    };

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (inView && tabVisible) {
        // Con "reducir movimiento" sigue vivo pero a ~25% de velocidad
        time += dt * (reduced ? 0.25 : 1.5);
        draw();
      }
      rafId = requestAnimationFrame(loop);
    };

    draw();
    rafId = requestAnimationFrame(loop);

    const onMove = (e) => {
      if (reduced) return;
      const r = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    };

    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const onVis = () => {
      tabVisible = !document.hidden;
      last = performance.now();
    };

    const onReduce = (e) => {
      reduced = e.matches;
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          inView = entries[0].isIntersecting;
          last = performance.now();
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const host = canvas.parentElement;
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', onVis);
    reduceQuery.addEventListener('change', onReduce);
    if (host) {
      host.addEventListener('pointermove', onMove, { passive: true });
      host.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      reduceQuery.removeEventListener('change', onReduce);
      if (host) {
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="r-hero__canvas" aria-hidden="true" />;
}
