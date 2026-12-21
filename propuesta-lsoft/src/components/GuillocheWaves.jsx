import React, { useEffect, useRef } from 'react';

/**
 * Tramas Guilloché vivas en Canvas 2D:
 * Curvas sinusoidales interferentes con flujo continuo y destellos viajeros
 * en la paleta LSOFT. Reacciona suavemente al cursor cuando está dentro del área.
 */
export default function GuillocheWaves({
  variant = 'light',
  lines = 18,
  className = '',
  animated = true,
}) {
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

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect?.width || 480));
      height = Math.max(1, Math.floor(rect?.height || 180));
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let time = 2.4;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.vx = (pointer.vx + (pointer.tx - pointer.x) * 0.06) * 0.84;
      pointer.vy = (pointer.vy + (pointer.ty - pointer.y) * 0.06) * 0.84;
      pointer.x += pointer.vx;
      pointer.y += pointer.vy;

      const steps = 64;
      const isCobalt = variant === 'cobalt';
      const isDark = variant === 'dark';

      for (let i = 0; i < lines; i++) {
        const t = i / Math.max(1, lines - 1);
        const phase = t * Math.PI * 2.1;
        const amp1 = height * (0.14 + Math.sin(t * Math.PI) * 0.16);
        const amp2 = height * (0.07 + Math.cos(t * Math.PI * 2) * 0.05);
        const baseY = height * (0.14 + t * 0.72);

        ctx.beginPath();
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          const x = u * width;
          const nx = u * Math.PI * 3.4;
          const y =
            baseY +
            Math.sin(nx + phase + time * 1.15 + pointer.x * 0.7) * amp1 +
            Math.cos(nx * 1.65 - phase * 0.85 - time * 0.8 + pointer.y * 0.5) * amp2;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const alpha = isCobalt
          ? 0.16 + Math.sin(t * Math.PI) * 0.28
          : isDark
          ? 0.14 + Math.sin(t * Math.PI) * 0.18
          : 0.1 + Math.sin(t * Math.PI) * 0.1;

        if (isCobalt) {
          ctx.strokeStyle =
            i % 3 === 0
              ? `rgba(72, 224, 250, ${alpha.toFixed(3)})`
              : `rgba(118, 198, 255, ${(alpha * 0.88).toFixed(3)})`;
        } else if (isDark) {
          ctx.strokeStyle = `rgba(56, 152, 236, ${alpha.toFixed(3)})`;
        } else {
          ctx.strokeStyle = `rgba(11, 101, 194, ${alpha.toFixed(3)})`;
        }

        ctx.lineWidth = isCobalt && i % 4 === 0 ? 1.25 : 0.95;
        ctx.stroke();
      }

      // Pulsos de luz recorriendo las curvas en el módulo cobalto
      if (isCobalt && animated) {
        const pulseCount = 4;
        for (let p = 0; p < pulseCount; p++) {
          const idx = Math.floor(((p + 0.5) / pulseCount) * (lines - 1));
          const t = idx / Math.max(1, lines - 1);
          const phase = t * Math.PI * 2.1;
          const amp1 = height * (0.14 + Math.sin(t * Math.PI) * 0.16);
          const amp2 = height * (0.07 + Math.cos(t * Math.PI * 2) * 0.05);
          const baseY = height * (0.14 + t * 0.72);

          const u = ((time * (0.12 + p * 0.025) + p * 0.27) % 1 + 1) % 1;
          const x = u * width;
          const nx = u * Math.PI * 3.4;
          const y =
            baseY +
            Math.sin(nx + phase + time * 1.15 + pointer.x * 0.7) * amp1 +
            Math.cos(nx * 1.65 - phase * 0.85 - time * 0.8 + pointer.y * 0.5) * amp2;

          ctx.fillStyle = 'rgba(0, 212, 245, 0.24)';
          ctx.beginPath();
          ctx.arc(x, y, 6.5, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = 'rgba(140, 242, 255, 0.92)';
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (animated && inView && tabVisible) {
        time += dt * (reduced ? 0.3 : 1.0);
        draw();
      }
      rafId = requestAnimationFrame(loop);
    };

    draw();
    if (animated) {
      rafId = requestAnimationFrame(loop);
    }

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
      { threshold: 0.02 }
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
  }, [variant, lines, animated]);

  return (
    <div className={`guilloche-wrap ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="guilloche-canvas" />
    </div>
  );
}
