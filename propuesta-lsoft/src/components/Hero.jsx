import React, { useState, useEffect, useMemo } from 'react';
import { Layers, Database, Cloud } from 'lucide-react';
import HeroArchitecturalCanvas from './HeroArchitecturalCanvas';
import RollingMetric from './RollingMetric';

// Orden natural de lectura: 01 -> 02 -> 03
const HERO_LAYERS = [
  {
    id: 'erp',
    num: '01',
    short: 'ERP',
    tag: 'CAPA 01 // SISTEMAS & ERP ACTUAL',
    sub: 'SAP · SOFTLAND · DYNAMICS 365',
    status: 'SINCRONIZADO',
    accent: 'teal',
    icon: Layers,
    summary: 'Conexión bidireccional sobre sus sistemas actuales sin interrumpir la operación.',
    modules: ['SAP / Softland Sync', 'Dynamics 365 & SharePoint', 'Cero doble digitación'],
  },
  {
    id: 'core',
    num: '02',
    short: 'CORE',
    tag: 'CAPA 02 // MOTOR LSOFT A MEDIDA',
    sub: '.NET · REACT · PYTHON · SQL',
    status: 'VALIDADO',
    accent: 'cyan',
    icon: Database,
    summary: 'Aplicaciones web, reglas de negocio y bases SQL diseñadas para su organización.',
    modules: ['APIs REST · < 65ms', 'Portales React & TypeScript', 'SQL Server / PostgreSQL'],
  },
  {
    id: 'cloud',
    num: '03',
    short: 'CLOUD',
    tag: 'CAPA 03 // CLOUD & CONTINUIDAD',
    sub: 'AZURE · AWS · CI/CD PIPELINES',
    status: 'RESGUARDADO',
    accent: 'cobalt',
    icon: Cloud,
    summary: 'Despliegues automatizados, control de identidades y monitoreo continuo 24/7.',
    modules: ['Microsoft Azure & AWS', 'Pipelines CI/CD & Docker', 'Key Vault · IAM · Backups'],
  },
];

export default function Hero() {
  const [activeIdx, setActiveIdx] = useState(0); // Inicia siempre en 01 · ERP
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_LAYERS.length);
    }, 3400);
    return () => clearInterval(id);
  }, [paused]);

  const spectrumBars = useMemo(() => {
    const palette = [
      '#072e5c',
      '#0b65c2',
      '#169bd5',
      '#00b7d8',
      '#15a388',
      '#8fb4d8',
      '#c9d7e6',
      '#0a4488',
    ];
    return Array.from({ length: 96 }, (_, i) => ({
      color: palette[(i * 3 + (i % 5)) % palette.length],
      w: i % 7 === 0 ? 2.4 : 1,
      delay: `${(i % 16) * -180}ms`,
    }));
  }, []);

  const handlePointerMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
    const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const activeLayer = HERO_LAYERS[activeIdx];

  return (
    <section
      className="r-hero"
      id="inicio"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Fondo animado continuo a todo el ancho, sin recortes laterales ni inferiores */}
      <HeroArchitecturalCanvas />

      <div className="arch-wrap r-hero__inner">
        <div className="r-hero__copy">
          <div className="spec-chip r-enter-1">
            <span>LSOFT // INGENIERÍA DE SOFTWARE &amp; CONTINUIDAD</span>
          </div>

          <h1 className="r-hero__title">
            <span className="r-mask">
              <span className="r-mask__line r-mask__line--1">
                Escale su operación integrando
              </span>
            </span>
            <span className="r-mask">
              <span className="r-mask__line r-mask__line--2">
                los sistemas que su empresa ya posee.
              </span>
            </span>
          </h1>

          <p className="r-hero__lead r-enter-2">
            Más de 18 años en Chile diseñando software a medida, conectando ERPs existentes y
            operando arquitecturas cloud con orden técnico, mantenibilidad y cero disrupción para su
            equipo.
          </p>

          <div className="r-hero__cta-row r-enter-3">
            <a href="#contacto" className="arch-btn arch-btn--lg">
              <span className="arch-btn__hatch" aria-hidden="true" />
              <span className="arch-btn__label">Evaluar un requerimiento</span>
            </a>
          </div>
        </div>

        {/* Escenario arquitectónico limpio y sin superposiciones ni recortes */}
        <div className="perspective-stage r-enter-4">
          <div className="stage-hud">
            {/* Orden 01 -> 02 -> 03 de izquierda a derecha */}
            <div className="stage-pills" role="tablist" aria-label="Capas de arquitectura LSOFT">
              {HERO_LAYERS.map((layer, idx) => (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIdx}
                  className={`stage-pill ${idx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  {layer.num} · {layer.short}
                </button>
              ))}
            </div>

            <div className="stage-callout">
              <div className="stage-callout__leader" aria-hidden="true">
                <span className="stage-callout__dot" />
              </div>
              <div className="stage-callout__meta" key={activeLayer.id}>
                <span className="stage-callout__title">{activeLayer.tag}</span>
                <span className="stage-callout__sub">{activeLayer.sub}</span>
              </div>
            </div>
          </div>

          {/* Plataforma en perspectiva limpia con las 3 láminas conectadas sin solaparse */}
          <div
            className="deck-3d-wrap"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            style={{
              transform: `perspective(1500px) rotateX(${(12 - tilt.y * 2.2).toFixed(
                2
              )}deg) rotateY(${(tilt.x * 2.2).toFixed(2)}deg)`,
            }}
          >
            <div className="deck-3d">
              <div className="deck-3d__scan" aria-hidden="true" />

              {/* Conectores animados sincronizados entre 01 -> 02 -> 03 */}
              <svg
                className="deck-3d__wires"
                viewBox="0 0 900 44"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="busGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#15a388" />
                    <stop offset="50%" stopColor="#00b7d8" />
                    <stop offset="100%" stopColor="#0b65c2" />
                  </linearGradient>
                </defs>

                {/* Riel base punteado */}
                <line
                  x1="150"
                  y1="20"
                  x2="750"
                  y2="20"
                  stroke="rgba(11, 101, 194, 0.18)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />

                {/* Barra de progreso conectada hasta la capa activa */}
                <line
                  x1="150"
                  y1="20"
                  x2={150 + activeIdx * 300}
                  y2="20"
                  stroke="url(#busGrad)"
                  strokeWidth="2.4"
                  className="deck-3d__wire-active"
                />

                {/* Paquetes de datos viajando en ambos sentidos */}
                <line
                  x1="150"
                  y1="20"
                  x2="750"
                  y2="20"
                  stroke="#00c4e8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="deck-3d__wire-pulse"
                />
                <line
                  x1="750"
                  y1="20"
                  x2="150"
                  y2="20"
                  stroke="#0b65c2"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  className="deck-3d__wire-pulse deck-3d__wire-pulse--rev"
                />

                {/* Conectores verticales hacia cada tarjeta */}
                {[
                  { x: 150, color: '#15a388', idx: 0 },
                  { x: 450, color: '#00b7d8', idx: 1 },
                  { x: 750, color: '#0b65c2', idx: 2 },
                ].map((pt) => {
                  const isCurrent = activeIdx === pt.idx;
                  return (
                    <g key={pt.idx}>
                      <line
                        x1={pt.x}
                        y1="20"
                        x2={pt.x}
                        y2="44"
                        stroke={pt.color}
                        strokeWidth={isCurrent ? '2' : '1'}
                        strokeOpacity={isCurrent ? '0.85' : '0.22'}
                      />
                      {isCurrent && (
                        <circle
                          cx={pt.x}
                          cy="20"
                          r="12"
                          fill="none"
                          stroke={pt.color}
                          strokeWidth="1.6"
                          className="deck-3d__node-ring"
                        />
                      )}
                      <circle
                        cx={pt.x}
                        cy="20"
                        r={isCurrent ? '6' : '4'}
                        fill={pt.color}
                        className="deck-3d__node-dot"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="deck-3d__cards">
                {HERO_LAYERS.map((layer, idx) => {
                  const Icon = layer.icon;
                  const isSelected = idx === activeIdx;
                  return (
                    <article
                      key={layer.id}
                      className={`deck-card deck-card--${layer.accent} ${
                        isSelected ? 'is-selected' : ''
                      }`}
                      onClick={() => setActiveIdx(idx)}
                    >
                      <div className="deck-card__top">
                        <span className="deck-card__num">
                          <Icon size={14} strokeWidth={2} />
                          <span>
                            {layer.num} · {layer.short}
                          </span>
                        </span>
                        <span className="deck-card__badge">{layer.status}</span>
                      </div>

                      <p className="deck-card__summary">{layer.summary}</p>

                      <span className="deck-card__progress" aria-hidden="true">
                        {isSelected && (
                          <span
                            key={`${layer.id}-${paused}`}
                            className={`deck-card__progress-fill ${paused ? 'is-paused' : ''}`}
                          />
                        )}
                      </span>

                      <ul className="deck-card__modules">
                        {layer.modules.map((m) => (
                          <li key={m}>{m}</li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cinta de espectro de datos animada a todo el ancho */}
      <div className="spectrum-strip" aria-hidden="true">
        {spectrumBars.map((bar, i) => (
          <span
            key={i}
            className="spectrum-strip__tick"
            style={{
              backgroundColor: bar.color,
              flexGrow: bar.w,
              animationDelay: bar.delay,
            }}
          />
        ))}
      </div>

      {/* Ledger de métricas con líneas punteadas arquitectónicas */}
      <div className="metrics-strip">
        <div className="arch-wrap metrics-strip__grid">
          <div className="metric-cell">
            <span className="metric-cell__tag">TRAYECTORIA COMPROBADA</span>
            <strong className="metric-cell__val">
              <RollingMetric target={18} suffix="+ años" />
            </strong>
            <span className="metric-cell__desc">
              Desarrollando y sosteniendo software empresarial en Chile
            </span>
          </div>

          <div className="metric-cell">
            <span className="metric-cell__tag">ECOSISTEMA MULTICLOUD</span>
            <strong className="metric-cell__val">3 Nubes</strong>
            <span className="metric-cell__desc">
              Arquitecturas certificadas en Microsoft Azure, AWS y Google Cloud
            </span>
          </div>

          <div className="metric-cell">
            <span className="metric-cell__tag">CONTINUIDAD OPERATIVA</span>
            <strong className="metric-cell__val">
              <RollingMetric target={100} suffix="%" />
            </strong>
            <span className="metric-cell__desc">
              Integrado sobre sus herramientas actuales sin detener su operación
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
