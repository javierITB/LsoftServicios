import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Check, ArrowRight, Activity } from 'lucide-react';
import { CAPABILITIES } from '../data/lsoftData';
import Reveal from './Reveal';

export default function CapabilitiesSection({ activeCapId, onSelectCap, onInquireTopic }) {
  const trackRef = useRef(null);
  const btnRefs = useRef({});
  const [clipStyle, setClipStyle] = useState({ clipPath: 'inset(4px 75% 4px 4px round 8px)' });
  const [activeStep, setActiveStep] = useState(0);
  const [hoverHold, setHoverHold] = useState(false);

  const updateClip = useCallback(() => {
    const track = trackRef.current;
    const btn = btnRefs.current[activeCapId];
    if (!track || !btn) return;

    const trackWidth = track.offsetWidth;
    const trackHeight = track.offsetHeight;
    if (trackWidth <= 0 || trackHeight <= 0) return;

    const topPx = btn.offsetTop;
    const leftPx = btn.offsetLeft;
    const rightPx = Math.max(0, trackWidth - (btn.offsetLeft + btn.offsetWidth));
    const bottomPx = Math.max(0, trackHeight - (btn.offsetTop + btn.offsetHeight));

    const topPct = ((topPx / trackHeight) * 100).toFixed(2);
    const rightPct = ((rightPx / trackWidth) * 100).toFixed(2);
    const bottomPct = ((bottomPx / trackHeight) * 100).toFixed(2);
    const leftPct = ((leftPx / trackWidth) * 100).toFixed(2);

    setClipStyle({
      clipPath: `inset(${topPct}% ${rightPct}% ${bottomPct}% ${leftPct}% round 8px)`,
    });
  }, [activeCapId]);

  useEffect(() => {
    updateClip();
    window.addEventListener('resize', updateClip);
    return () => window.removeEventListener('resize', updateClip);
  }, [updateClip]);

  // Reinicia y ejecuta un ciclo vivo de 3.2s por las 3 etapas del esquema técnico
  useEffect(() => {
    setActiveStep(0);
  }, [activeCapId]);

  useEffect(() => {
    if (hoverHold) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 3);
    }, 1450);

    return () => clearInterval(interval);
  }, [activeCapId, hoverHold]);

  const current = CAPABILITIES.find((c) => c.id === activeCapId) || CAPABILITIES[0];

  return (
    <section className="section section--grid-light" id="capacidades">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Capacidades técnicas alineadas a la operación real de su organización.</h2>
          <p>
            Combinamos desarrollo de software, integración de plataformas existentes, arquitectura
            cloud y administración de datos en un solo equipo responsable.
          </p>
        </Reveal>

        <Reveal delay={70}>
        <div className="cap-tabs-shell">
          <div className="cap-tabs" ref={trackRef} role="tablist" aria-label="Áreas de servicio LSOFT">
            {CAPABILITIES.map((cap) => {
              const selected = cap.id === current.id;
              return (
                <button
                  key={cap.id}
                  ref={(el) => {
                    btnRefs.current[cap.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`cap-tab-${cap.id}`}
                  aria-selected={selected}
                  aria-controls={`cap-panel-${cap.id}`}
                  className="cap-tabs__btn"
                  onClick={() => onSelectCap(cap.id)}
                >
                  {cap.tabLabel}
                </button>
              );
            })}

            <div className="cap-tabs__overlay" style={clipStyle} aria-hidden="true">
              {CAPABILITIES.map((cap) => (
                <span key={cap.id} className="cap-tabs__btn cap-tabs__btn--overlay">
                  {cap.tabLabel}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="cap-workbench"
          role="tabpanel"
          id={`cap-panel-${current.id}`}
          aria-labelledby={`cap-tab-${current.id}`}
        >
          <div key={current.id} className="cap-workbench__grid">
            <div className="cap-workbench__info">
              <h3>{current.title}</h3>
              <p className="cap-workbench__lead">{current.lead}</p>

              <ul className="deliverable-list">
                {current.deliverables.map((item) => (
                  <li key={item}>
                    <span className="deliverable-list__check" aria-hidden="true">
                      <Check size={15} strokeWidth={2.4} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="cap-workbench__footer">
                <ul className="tag-row" aria-label="Herramientas principales">
                  {current.stack.map((tech) => (
                    <li key={tech} className="tech-pill">
                      {tech}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="inline-cta"
                  onClick={() => onInquireTopic(current.title)}
                >
                  <span>Consultar sobre {current.tabLabel.toLowerCase()}</span>
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="blueprint-card"
              aria-label={current.blueprint.title}
              onPointerEnter={() => setHoverHold(true)}
              onPointerLeave={() => setHoverHold(false)}
            >
              <div className="blueprint-card__header">
                <div className="blueprint-card__title-wrap">
                  <Activity size={15} strokeWidth={2.2} className="blueprint-card__activity" />
                  <span className="mono-label">{current.blueprint.title}</span>
                </div>
                <span className="blueprint-card__badge">Simulación activa</span>
              </div>

              <div className="blueprint-progress" aria-hidden="true">
                <span
                  className="blueprint-progress__bar"
                  style={{ transform: `scaleX(${(activeStep + 1) / 3})` }}
                />
              </div>

              <div className="blueprint-card__flow">
                {current.blueprint.rows.map((row, idx) => {
                  const isLive = idx === activeStep;
                  return (
                    <div
                      key={row.label}
                      className={`blueprint-row ${isLive ? 'is-live' : ''}`}
                      onClick={() => setActiveStep(idx)}
                    >
                      <span className="blueprint-row__index">0{idx + 1}</span>
                      <span className="blueprint-row__label">{row.label}</span>
                      <span className="blueprint-row__state">{row.state}</span>
                    </div>
                  );
                })}
              </div>

              <p className="blueprint-card__note">{current.blueprint.footnote}</p>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
