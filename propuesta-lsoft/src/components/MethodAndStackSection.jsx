import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS, TECH_MATRIX } from '../data/lsoftData';
import HeroCanvas from './HeroCanvas';

const MANIFESTO_WORDS =
  'Construimos software que se integra a la realidad de su empresa, respeta la continuidad de sus sistemas actuales y evoluciona con orden técnico año tras año.'.split(
    ' '
  );

export default function MethodAndStackSection() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0.35);
  const [selectedGroup, setSelectedGroup] = useState('Todos');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setScrollProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // De 0 cuando la sección asoma a 1 cuando está centrada/avanzada en pantalla
      const raw = (vh * 0.82 - rect.top) / Math.max(1, rect.height * 0.62);
      const clamped = Math.max(0.08, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const litWordCount = Math.round(scrollProgress * MANIFESTO_WORDS.length);
  const filterTabs = ['Todos', ...TECH_MATRIX.map((t) => t.group)];

  return (
    <section className="method-dark" id="metodo" ref={sectionRef}>
      <HeroCanvas mode="network" />
      <div className="method-dark__glow" aria-hidden="true" />

      <div className="wrap method-dark__inner">
        {/* Momento scroll-driven: declaración ejecutiva iluminada palabra por palabra */}
        <div className="manifesto-block">
          <p className="manifesto-text" aria-label={MANIFESTO_WORDS.join(' ')}>
            {MANIFESTO_WORDS.map((word, idx) => {
              const isLit = idx <= litWordCount;
              return (
                <span
                  key={`${word}-${idx}`}
                  className={`manifesto-word ${isLit ? 'is-lit' : ''}`}
                >
                  {word}{' '}
                </span>
              );
            })}
          </p>
        </div>

        {/* Línea de progreso de ingeniería sincronizada con el scroll */}
        <div className="method-timeline-wrap">
          <div className="method-beam" aria-hidden="true">
            <span
              className="method-beam__fill"
              style={{ transform: `scaleX(${scrollProgress.toFixed(3)})` }}
            />
          </div>

          <div className="process-track" aria-label="Etapas de trabajo LSOFT">
            {PROCESS_STEPS.map((item, idx) => {
              const threshold = idx * 0.34;
              const reached = scrollProgress >= threshold;
              return (
                <article
                  className={`process-step process-step--dark ${reached ? 'is-reached' : ''}`}
                  key={item.step}
                >
                  <div className="process-step__num" aria-hidden="true">
                    {item.step}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        {/* Matriz interactiva del ecosistema tecnológico */}
        <div className="stack-explorer" aria-label="Ecosistema tecnológico LSOFT">
          <div className="stack-explorer__head">
            <div>
              <h3>Ecosistema tecnológico comprobado</h3>
              <p>Plataformas, lenguajes e infraestructura que operamos e integramos a diario.</p>
            </div>

            <div className="stack-filters" role="tablist" aria-label="Filtrar tecnologías por área">
              {filterTabs.map((tab) => {
                const active = selectedGroup === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`stack-filter-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setSelectedGroup(tab)}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="stack-cards-grid">
            {TECH_MATRIX.filter(
              (row) => selectedGroup === 'Todos' || row.group === selectedGroup
            ).map((row) => (
              <div className="stack-domain-card" key={row.group}>
                <h4>{row.group}</h4>
                <ul>
                  {row.items.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
