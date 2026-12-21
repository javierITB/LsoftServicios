import React, { useState, useEffect } from 'react';

const STEPS = [
  {
    id: 'diagnostico',
    tag: 'DIAGNÓSTICO',
    title: 'Levantamiento operacional',
    desc: 'Revisamos sus procesos actuales, bases de datos, ERPs involucrados y puntos críticos antes de comprometer arquitectura o plazos.',
    slabLabel: 'Procesos & ERP',
    slabStat: '100% mapeado',
  },
  {
    id: 'arquitectura',
    tag: 'ARQUITECTURA',
    title: 'Propuesta y contratos técnicos',
    desc: 'Definimos integraciones, esquemas SQL, seguridad de accesos y entregables verificables respetando la operación diaria de su equipo.',
    slabLabel: 'APIs & Esquema SQL',
    slabStat: '0 fricción',
  },
  {
    id: 'construccion',
    tag: 'INGENIERÍA',
    title: 'Construcción modular y QA',
    desc: 'Desarrollamos con entregas quincenales, control de versiones, ambientes separados y pruebas de carga e integración continuas.',
    slabLabel: 'Pipelines CI/CD',
    slabStat: 'QA automatizado',
  },
  {
    id: 'continuidad',
    tag: 'CONTINUIDAD',
    title: 'Despliegue y evolución',
    desc: 'Acompañamos la salida a producción, el traspaso documentado y la evolución posterior para sostener el rendimiento año tras año.',
    slabLabel: 'Cloud & Soporte SLA',
    slabStat: '24/7 resguardado',
  },
];

export default function ExecutionStepsSection() {
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);

  useEffect(() => {
    if (hold) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % STEPS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [hold]);

  return (
    <section
      className="obsidian-steps"
      id="ejecucion"
      onPointerEnter={() => setHold(true)}
      onPointerLeave={() => setHold(false)}
    >
      <div className="arch-wrap obsidian-steps__frame">
        {/* Columna izquierda: Stepper editorial con barra de tiempo activa */}
        <div className="obsidian-steps__left">
          <span className="spec-chip spec-chip--dark">CÓMO EJECUTAMOS</span>
          <h2>
            Cuatro etapas.
            <br />
            Cero detenciones en su operación.
          </h2>

          <div className="stepper-list" role="tablist" aria-label="Etapas de trabajo LSOFT">
            {STEPS.map((step, idx) => {
              const isCurrent = idx === active;
              return (
                <div
                  key={step.id}
                  className={`stepper-item ${isCurrent ? 'is-current' : ''}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    className="stepper-trigger"
                    onClick={() => setActive(idx)}
                  >
                    <span className="stepper-dot" aria-hidden="true" />
                    <span className="stepper-tag">{step.tag}</span>
                  </button>

                  {isCurrent && (
                    <div className="stepper-body" key={step.id}>
                      <h3>{step.title}</h3>
                      <p>{step.desc}</p>
                      <div className="stepper-progress" aria-hidden="true">
                        <span
                          className={`stepper-progress__fill ${hold ? 'is-paused' : ''}`}
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Columna derecha: Stack Monolítico 3D Isométrico interactivo (estilo replay.ai) */}
        <div className="obsidian-steps__right" aria-hidden="true">
          <div className="iso-stage">
            <div className="iso-stack">
              {STEPS.map((step, idx) => {
                const isSelected = idx === active;
                // Rango 0 = al frente (etapa activa); las demás se apilan detrás en orden
                const rank = (idx - active + STEPS.length) % STEPS.length;
                return (
                  <div
                    key={step.id}
                    className={`iso-slab iso-rank-${rank} ${isSelected ? 'is-active' : ''}`}
                    onClick={() => setActive(idx)}
                  >
                    <div className="iso-slab__face">
                      <div className="iso-slab__grid">
                        <div className="iso-cell">
                          <span className="iso-line" />
                          <span className="iso-line iso-line--short" />
                          <span className="iso-led" />
                        </div>
                        <div className="iso-cell">
                          <span className="iso-line" />
                          <span className="iso-line iso-line--short" />
                          <span className="iso-led" />
                        </div>
                        <div className="iso-cell">
                          <span className="iso-line" />
                          <span className="iso-line iso-line--short" />
                          <span className="iso-led" />
                        </div>
                        <div className="iso-cell">
                          <span className="iso-line" />
                          <span className="iso-line iso-line--short" />
                          <span className="iso-led" />
                        </div>
                      </div>

                      <div className="iso-slab__footer">
                        <span>{step.slabLabel}</span>
                        <strong>{step.slabStat}</strong>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="iso-telemetry">
              <span className="iso-telemetry__val">18+ Años</span>
              <span className="iso-telemetry__sub">INGENIERÍA CONTINUA // LSOFT CHILE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
