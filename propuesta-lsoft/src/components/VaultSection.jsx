import React, { useState, useEffect } from 'react';
import {
  Layers,
  Database,
  Cloud,
  Code2,
  ShieldCheck,
  RefreshCw,
  Server,
  Workflow,
} from 'lucide-react';
import GuillocheWaves from './GuillocheWaves';

const VAULT_ITEMS = [
  { label: 'SISTEMAS ERP & GESTIÓN', detail: 'SAP · Softland · Defontana', icon: Layers },
  { label: 'ECOSISTEMA MICROSOFT', detail: 'Dynamics 365 · SharePoint', icon: Workflow },
  { label: 'BASES DE DATOS CRÍTICAS', detail: 'SQL Server · PostgreSQL', icon: Database },
  { label: 'PORTALES & SOFTWARE INTERNO', detail: 'React · TypeScript · .NET', icon: Code2 },
  { label: 'ARQUITECTURA CLOUD', detail: 'Azure · AWS Serverless · GCP', icon: Cloud },
  { label: 'MODERNIZACIÓN LEGACY', detail: 'Refactorización por etapas', icon: RefreshCw },
  { label: 'SERVIDORES & DEVOPS', detail: 'CI/CD · Docker · Linux / Win', icon: Server },
  { label: 'SEGURIDAD & ACCESOS', detail: 'Key Vault · IAM · Hardening', icon: ShieldCheck },
];

export default function VaultSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % VAULT_ITEMS.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="vault-sec" id="boveda">
      <div className="arch-wrap">
        <div className="vault-sec__intro">
          <h2>
            Su empresa ya cuenta con la base operativa. Nosotros la conectamos y proyectamos.
          </h2>

          <div className="vault-sec__prose">
            <p>
              Reemplazar sistemas centrales desde cero consume presupuesto, meses de trabajo y
              desgasta a los equipos. La ventaja competitiva está en destrabar los puntos lentos sin
              frenar el negocio.
            </p>
            <p>
              En LSOFT intervenimos directamente sobre sus plataformas actuales: integramos datos
              dispersos, modernizamos módulos críticos y automatizamos despliegues con total
              trazabilidad.
            </p>
          </div>
        </div>

        {/* Bóveda arquitectónica en perspectiva con paredes Guilloché (estilo replay.ai) */}
        <div className="vault-chamber">
          <div className="vault-chamber__label">ACTIVOS Y SISTEMAS QUE INTEGRAMOS</div>

          <div className="vault-room">
            {/* Paredes en perspectiva con tramas sinusoidales */}
            <div className="vault-wall vault-wall--top" aria-hidden="true">
              <GuillocheWaves variant="light" lines={12} />
            </div>
            <div className="vault-wall vault-wall--left" aria-hidden="true" />
            <div className="vault-wall vault-wall--right" aria-hidden="true" />

            {/* Matriz central 2x4 con líneas punteadas de plano */}
            <div className="vault-matrix">
              {VAULT_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isLit = idx === activeIdx;
                return (
                  <div
                    key={item.label}
                    className={`vault-cell ${isLit ? 'is-lit' : ''}`}
                    onPointerEnter={() => setActiveIdx(idx)}
                  >
                    <div className="vault-cell__main">
                      <span className="vault-cell__name">{item.label}</span>
                      <span className="vault-cell__sub">{item.detail}</span>
                    </div>
                    <span className="vault-cell__icons">
                      <Icon size={16} strokeWidth={1.8} />
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="vault-wall vault-wall--bottom" aria-hidden="true">
              <GuillocheWaves variant="light" lines={12} />
            </div>
          </div>
        </div>
      </div>

      {/* Horizonte cobalto/cian en perspectiva que conecta hacia la banda azul tejida */}
      <div className="vault-horizon" aria-hidden="true">
        <div className="vault-horizon__wedge" />
        <div className="vault-horizon__beam" />
      </div>
    </section>
  );
}
