import React from 'react';
import { OPERATIONAL_SCENARIOS } from '../data/lsoftData';
import Reveal from './Reveal';

function ScenarioDiagram({ index }) {
  if (index === 0) {
    // Diagrama 1: Hub ERP centralizando 3 orígenes fragmentados
    return (
      <svg viewBox="0 0 340 108" className="scenario-svg" aria-hidden="true">
        <path
          d="M 38 24 C 95 24, 110 54, 165 54 M 38 54 L 165 54 M 38 84 C 95 84, 110 54, 165 54 M 185 54 L 302 54"
          className="scenario-svg__track"
        />
        <path
          d="M 38 24 C 95 24, 110 54, 165 54 L 302 54"
          className="scenario-svg__pulse"
        />
        <path
          d="M 38 84 C 95 84, 110 54, 165 54 L 302 54"
          className="scenario-svg__pulse scenario-svg__pulse--delayed"
        />
        <circle cx="38" cy="24" r="6" className="scenario-svg__dot" />
        <circle cx="38" cy="54" r="6" className="scenario-svg__dot" />
        <circle cx="38" cy="84" r="6" className="scenario-svg__dot" />
        <rect x="142" y="34" width="62" height="40" rx="9" className="scenario-svg__hub" />
        <text x="173" y="58" textAnchor="middle" className="scenario-svg__hub-txt">
          API ERP
        </text>
        <rect x="258" y="37" width="64" height="34" rx="8" className="scenario-svg__target" />
        <text x="290" y="58" textAnchor="middle" className="scenario-svg__target-txt">
          Dato único
        </text>
      </svg>
    );
  }

  if (index === 1) {
    // Diagrama 2: Puente de modernización gradual Legacy -> Servicios modernos
    return (
      <svg viewBox="0 0 340 108" className="scenario-svg" aria-hidden="true">
        <path
          d="M 56 54 L 154 54 C 194 54, 206 30, 266 30 M 154 54 C 194 54, 206 78, 266 78"
          className="scenario-svg__track"
        />
        <path
          d="M 56 54 L 154 54 C 194 54, 206 30, 266 30"
          className="scenario-svg__pulse"
        />
        <path
          d="M 56 54 L 154 54 C 194 54, 206 78, 266 78"
          className="scenario-svg__pulse scenario-svg__pulse--delayed"
        />
        <rect x="20" y="36" width="68" height="36" rx="8" className="scenario-svg__legacy" />
        <text x="54" y="58" textAnchor="middle" className="scenario-svg__target-txt">
          Legacy
        </text>
        <circle cx="154" cy="54" r="16" className="scenario-svg__hub" />
        <text x="154" y="58" textAnchor="middle" className="scenario-svg__hub-txt">
          API
        </text>
        <rect x="242" y="15" width="76" height="30" rx="7" className="scenario-svg__target" />
        <text x="280" y="34" textAnchor="middle" className="scenario-svg__target-txt">
          Web App
        </text>
        <rect x="242" y="63" width="76" height="30" rx="7" className="scenario-svg__target" />
        <text x="280" y="82" textAnchor="middle" className="scenario-svg__target-txt">
          SQL Activo
        </text>
      </svg>
    );
  }

  // Diagrama 3: 3 carriles paralelos Cloud / CI-CD / Respaldo SQL
  return (
    <svg viewBox="0 0 340 108" className="scenario-svg" aria-hidden="true">
      <path
        d="M 36 54 C 76 54, 82 24, 124 24 L 222 24 C 260 24, 266 54, 304 54"
        className="scenario-svg__track"
      />
      <path d="M 36 54 L 304 54" className="scenario-svg__track" />
      <path
        d="M 36 54 C 76 54, 82 84, 124 84 L 222 84 C 260 84, 266 54, 304 54"
        className="scenario-svg__track"
      />
      <path d="M 36 54 L 304 54" className="scenario-svg__pulse" />
      <path
        d="M 36 54 C 76 54, 82 24, 124 24 L 222 24 C 260 24, 266 54, 304 54"
        className="scenario-svg__pulse scenario-svg__pulse--delayed"
      />
      <circle cx="36" cy="54" r="8" className="scenario-svg__dot" />
      <rect x="136" y="12" width="72" height="24" rx="6" className="scenario-svg__target" />
      <text x="172" y="28" textAnchor="middle" className="scenario-svg__target-txt">
        CI / CD
      </text>
      <rect x="136" y="42" width="72" height="24" rx="6" className="scenario-svg__hub" />
      <text x="172" y="58" textAnchor="middle" className="scenario-svg__hub-txt">
        Cloud SLA
      </text>
      <rect x="136" y="72" width="72" height="24" rx="6" className="scenario-svg__target" />
      <text x="172" y="88" textAnchor="middle" className="scenario-svg__target-txt">
        SQL Tuning
      </text>
      <circle cx="304" cy="54" r="9" className="scenario-svg__end" />
    </svg>
  );
}

export default function ScenariosSection() {
  return (
    <section className="section section--surface" id="escenarios">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Dónde generamos impacto concreto dentro de su empresa.</h2>
          <p>
            Cada intervención parte por destrabar cuellos de botella reales sin forzar migraciones
            traumáticas ni alterar la cultura operativa de sus equipos.
          </p>
        </Reveal>

        <div className="scenarios-grid">
          {OPERATIONAL_SCENARIOS.map((row, idx) => (
            <Reveal key={row.domain} delay={idx * 65}>
            <article className="scenario-card">
              <div className="scenario-card__visual">
                <ScenarioDiagram index={idx} />
              </div>

              <div className="scenario-card__body">
                <h3>{row.domain}</h3>

                <div className="scenario-card__pair">
                  <div className="scenario-block scenario-block--before">
                    <span className="scenario-block__tag">Desafío frecuente</span>
                    <p>{row.challenge}</p>
                  </div>

                  <div className="scenario-block scenario-block--after">
                    <span className="scenario-block__tag scenario-block__tag--brand">
                      Intervención y resultado LSOFT
                    </span>
                    <p>{row.solution}</p>
                    <p className="scenario-block__outcome">{row.outcome}</p>
                  </div>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
