import React, { useState, useEffect } from 'react';
import {
  Cloud,
  Code2,
  Database,
  Layers,
  Server,
  ShieldCheck,
  Terminal,
  Workflow,
} from 'lucide-react';
import CobaltShaderCanvas from './CobaltShaderCanvas';
import GuillocheWaves from './GuillocheWaves';

const ORBIT_NODES = [
  { pos: 'top', name: 'Azure & M365', icon: Cloud },
  { pos: 'tr', name: 'AWS Serverless', icon: Server },
  { pos: 'right', name: 'C# & .NET', icon: Code2 },
  { pos: 'br', name: 'React & Next.js', icon: Layers },
  { pos: 'bottom', name: 'SQL & Postgres', icon: Database },
  { pos: 'bl', name: 'Python & Node', icon: Terminal },
  { pos: 'left', name: 'SAP & Softland', icon: Workflow },
  { pos: 'tl', name: 'Ciberseguridad', icon: ShieldCheck },
];

export default function OrbitalEcosystemSection() {
  const [pulseIdx, setPulseIdx] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => {
      setPulseIdx((prev) => (prev + 1) % ORBIT_NODES.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="orbital-sec" id="ecosistema">
      <div className="arch-wrap orbital-sec__grid">
        <div className="orbital-sec__copy">
          <span className="spec-chip">ECOSISTEMA TECNOLÓGICO</span>
          <h2>
            Cualquier industria.
            <br />
            Un estándar de ingeniería.
          </h2>
          <p>
            Acompañamos a organizaciones financieras, comerciales, logísticas, industriales y de
            servicios en Chile. Más allá del rubro, lo esencial es que sus plataformas, bases de
            datos y despliegues operen bajo una arquitectura limpia, segura y documentada.
          </p>
        </div>

        {/* Diagrama orbital arquitectónico con anillo Guilloché y núcleo Cobalto vivo (estilo replay.ai) */}
        <div className="orbital-hub" aria-label="Núcleo tecnológico LSOFT">
          <div className="orbital-hub__ring" aria-hidden="true">
            <GuillocheWaves variant="light" lines={16} />
          </div>

          <div className="orbital-hub__core">
            <div className="orbital-hub__core-inner">
              <CobaltShaderCanvas density="compact" />
              <div className="orbital-hub__core-label">
                <span>NÚCLEO</span>
                <strong>LSOFT</strong>
              </div>
            </div>
          </div>

          {ORBIT_NODES.map((node, idx) => {
            const Icon = node.icon;
            const active = idx === pulseIdx;
            return (
              <div
                key={node.name}
                className={`orbit-box orbit-box--${node.pos} ${active ? 'is-active' : ''}`}
                onPointerEnter={() => setPulseIdx(idx)}
              >
                <Icon size={15} strokeWidth={1.8} />
                <span>{node.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
