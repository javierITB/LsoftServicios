import React, { useEffect, useRef } from 'react';

/**
 * Núcleo Canvas de Campo Tejido & Flujo de Datos LSOFT:
 * Dibuja una superficie azul cobalto/cian con ondas Guilloché vivas y
 * paquetes luminosos que reaccionan con inercia spring al cursor.
 */
export default function CobaltShaderCanvas({ className = '', density = 'rich' }) {
  const canvasRef = useRef(null);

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

    const pointer = { tx: 0, ty: 0, x: 0, y: 0, vx: 0, vy: 0 };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect?.width || 600));
      height = Math.max(1, Math.floor(rect?.height || 360));
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let time = 8.4;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      pointer.vx = (pointer.vx + (pointer.tx - pointer.x) * 0.05) * 0.84;
      pointer.vy = (pointer.vy + (pointer.ty - pointer.y) * 0.05) * 0.84;
      pointer.x += pointer.vx;
      pointer.y += pointer.vy;

      // Base tejida azul Prusia / Cobalto LSOFT
      const bgGrad = ctx.createLinearGradient(0, 0, width, height);
      bgGrad.addColorStop(0, '#072c59');
      bgGrad.addColorStop(0.52, '#0a4386');
      bgGrad.addColorStop(1, '#073368');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Luz radial reactiva
      const pool = ctx.createRadialGradient(
        width * (0.55 + pointer.x * 0.18),
        height * (0.45 + pointer.y * 0.18),
        12,
        width * 0.55,
        height * 0.45,
        Math.max(width, height) * 0.72
      );
      pool.addColorStop(0, 'rgba(0, 196, 232, 0.28)');
      pool.addColorStop(0.5, 'rgba(11, 101, 194, 0.14)');
      pool.addColorStop(1, 'rgba(5, 22, 46, 0)');
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, width, height);

      // Trama cruzada fina tipo textil/blueprint (como el bloque azul de replay.ai)
      ctx.strokeStyle = 'rgba(164, 214, 255, 0.06)';
      ctx.lineWidth = 1;
      const step = 10;
      ctx.beginPath();
      for (let x = -height; x < width + height; x += step) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
      }
      ctx.stroke();

      // Curvas Guilloché interferentes animadas
      const curveCount = density === 'compact' ? 16 : 26;
      for (let i = 0; i < curveCount; i++) {
        const t = i / (curveCount - 1);
        const yBase = height * (0.12 + t * 0.76);
        const alpha = 0.09 + Math.sin(t * Math.PI) * 0.2;
        ctx.strokeStyle =
          i % 3 === 0
            ? `rgba(0, 212, 245, ${alpha.toFixed(3)})`
            : `rgba(130, 198, 255, ${(alpha * 0.85).toFixed(3)})`;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        const segs = 48;
        for (let s = 0; s <= segs; s++) {
          const px = (s / segs) * width;
          const u = (s / segs) * Math.PI * 3.4;
          const py =
            yBase +
            Math.sin(u + time * 0.9 + t * 3.6 + pointer.x * 1.1) * (20 + t * 16) +
            Math.cos(u * 1.8 - time * 0.65 + t * 2.2) * 12;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    };

    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!isReduced && inView && tabVisible) {
        time += dt;
        render();
      }
      rafId = requestAnimationFrame(tick);
    };

    render();
    rafId = requestAnimationFrame(tick);

    const onMove = (e) => {
      if (isReduced) return;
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
      isReduced = e.matches;
      render();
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
    const ro = host ? new ResizeObserver(() => {
      resize();
      render();
    }) : null;
    if (ro && host) ro.observe(host);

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
      if (ro) ro.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onVis);
      reduceQuery.removeEventListener('change', onReduce);
      if (host) {
        host.removeEventListener('pointermove', onMove);
        host.removeEventListener('pointerleave', onLeave);
      }
    };
  }, [density]);

  return <canvas ref={canvasRef} className={`cobalt-canvas ${className}`} aria-hidden="true" />;
}
