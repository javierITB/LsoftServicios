import React, { useState } from 'react';
import { Layers, ShieldCheck } from 'lucide-react';
import CobaltShaderCanvas from './CobaltShaderCanvas';
import GuillocheWaves from './GuillocheWaves';

const TOTAL_BARS = 8;

const SCALE_TOWERS = [
  {
    id: 'Soporte evolutivo y continuidad',
    title: 'Continuidad & SLA',
    scope: 'MANTENCIÓN · EVOLUCIÓN MENSUAL',
    summary:
      'Respaldo continuo para plataformas en producción, ajustes funcionales, tuning SQL y atención priorizada.',
    filledBars: 3,
    tone: 'muted',
    foot: 'PLATAFORMAS ACTIVAS',
  },
  {
    id: 'Proyecto llave en mano',
    title: 'Llave en Mano',
    scope: 'ALCANCE CERRADO · HITOS DEFINIDOS',
    summary:
      'Ejecución integral de inicio a fin: diagnóstico, arquitectura, desarrollo, pruebas y puesta en marcha.',
    filledBars: 6,
    tone: 'teal',
    foot: 'PROYECTOS A MEDIDA',
  },
  {
    id: 'Célula o especialistas integrados',
    title: 'Célula & Staff TI',
    scope: 'EQUIPO DEDICADO · ALTA VELOCIDAD',
    summary:
      'Especialistas senior o células completas integradas a su hoja de ruta con supervisión técnica LSOFT.',
    filledBars: 8,
    tone: 'cyan',
    foot: 'ESCALAMIENTO ÁGIL',
  },
];

export default function CobaltScaleSection({ onSelectModality }) {
  const [hoveredId, setHoveredId] = useState('Célula o especialistas integrados');

  return (
    <section className="cobalt-band" id="modalidades">
      <CobaltShaderCanvas />

      <div className="arch-wrap cobalt-band__inner">
        <div className="cobalt-band__top">
          <div className="cobalt-band__intro">
            <span className="spec-chip spec-chip--cobalt">MODALIDADES DE COLABORACIÓN</span>
            <h2>Capacidad técnica calibrada a la escala de su empresa.</h2>

            <div className="cobalt-wave-box" aria-hidden="true">
              <GuillocheWaves variant="cobalt" lines={20} />
            </div>
          </div>

          <div className="towers-grid">
            {SCALE_TOWERS.map((col) => {
              const active = hoveredId === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  className={`tower-col ${active ? 'is-active' : ''}`}
                  onPointerEnter={() => setHoveredId(col.id)}
                  onClick={() => onSelectModality(col.id)}
                >
                  <span className="tower-corner tower-corner--tl" aria-hidden="true" />
                  <span className="tower-corner tower-corner--tr" aria-hidden="true" />
                  <span className="tower-corner tower-corner--bl" aria-hidden="true" />
                  <span className="tower-corner tower-corner--br" aria-hidden="true" />

                  <div className="tower-col__head">
                    <strong className="tower-col__title">{col.title}</strong>
                    <span className="tower-col__scope">{col.scope}</span>
                    <p className="tower-col__summary">{col.summary}</p>
                  </div>

                  <div className="tower-col__bottom">
                    <div className={`tower-bars tower-bars--${col.tone}`} aria-hidden="true">
                      {Array.from({ length: TOTAL_BARS }, (_, idx) => {
                        // Llenado de abajo hacia arriba (idx 0 = arriba, TOTAL_BARS - 1 = abajo)
                        const isFilled = idx >= TOTAL_BARS - col.filledBars;
                        return (
                          <span
                            key={idx}
                            className={`tower-bar ${isFilled ? 'is-filled' : 'is-empty'}`}
                            style={isFilled ? { animationDelay: `${idx * 90}ms` } : undefined}
                          />
                        );
                      })}
                    </div>

                    <span className="tower-col__foot">{col.foot} →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cobalt-band__bottom">
          <div className="cobalt-note">
            <h3>
              <Layers size={18} strokeWidth={1.8} />
              <span>Cómo dimensionamos cada servicio</span>
            </h3>
            <p>
              Evaluamos la criticidad operacional, los sistemas existentes y la urgencia de su hoja
              de ruta para proponer alcances cerrados por hitos, especialistas integrados a su área
              de TI o acompañamiento evolutivo continuo.
            </p>
          </div>

          <div className="cobalt-note">
            <h3>
              <ShieldCheck size={18} strokeWidth={1.8} />
              <span>Gobernanza y respaldo técnico LSOFT</span>
            </h3>
            <p>
              Cada modalidad incluye documentación clara, estándares de seguridad, control de
              versiones y supervisión senior directa desde LSOFT para asegurar que el conocimiento
              permanezca en su organización.
            </p>
          </div>
        </div>
      </div>

      {/* Franja estriada de transición hacia la sección obsidiana */}
      <div className="cobalt-stripes" aria-hidden="true" />
    </section>
  );
}
