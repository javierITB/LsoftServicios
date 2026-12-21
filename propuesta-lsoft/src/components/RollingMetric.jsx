import React, { useEffect, useState } from 'react';

/**
 * Contador numérico único en carga (regla motion.md: 1000ms ease-out,
 * valor final presente de inmediato en HTML/reduced-motion y tabular-nums).
 */
export default function RollingMetric({ target = 18, suffix = '+', duration = 1050 }) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    setValue(1);

    const tick = (now) => {
      const elapsed = Math.min(1, (now - start) / duration);
      // Curva ease-out cúbica fuerte
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.max(1, Math.round(eased * target));
      setValue(current);
      if (elapsed < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return (
    <span className="tabular-metric">
      {value}
      {suffix}
    </span>
  );
}
