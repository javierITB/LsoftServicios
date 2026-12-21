import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Check } from 'lucide-react';
import CobaltShaderCanvas from './CobaltShaderCanvas';

const INSPECTOR_TABS = [
  {
    id: 'software',
    tab: 'Software y Legacy',
    kicker: 'MODERNIZACIÓN & DESARROLLO',
    heading: 'Evolucione sistemas críticos sin arriesgar la operación diaria.',
    copy: 'Construimos aplicaciones web, portales internos y flujos de gestión alineados a sus reglas reales de negocio. Cuando existe software antiguo crítico, aplicamos desacoplamiento modular por APIs para migrar por etapas verificables.',
    actionTopic: 'Software a medida y modernización legacy',
    terminalMeta: {
      from: 'MÓDULO LEGACY // CORE OPERATIVO',
      to: 'CAPA MODERNA // .NET + REACT + SQL',
      subject: 'MIGRACIÓN GRADUAL — SIN DETENCIÓN DE SERVICIO',
    },
    terminalLines: [
      { prefix: 'ESTADO:', token: 'OPERACIÓN CONTINUA · 0 CORTES', hi: true },
      { prefix: 'CONTRATO API:', token: 'POST /api/v2/operaciones/validar', hi: false },
      { prefix: 'INTERFAZ:', token: 'Portal Web React + TypeScript', hi: true },
      { prefix: 'INTEGRIDAD SQL:', token: 'Transacción ACID · Historial preservado', hi: true },
      { prefix: 'STACK:', token: 'C# / .NET · Node.js · Angular · Next.js', hi: false },
    ],
  },
  {
    id: 'integraciones',
    tab: 'Integraciones y ERP',
    kicker: 'CONECTIVIDAD TRANSACCIONAL',
    heading: 'Sus sistemas hablando en tiempo real, sin doble digitación.',
    copy: 'Conectamos SAP, Softland, Defontana, Dynamics 365, SharePoint y plataformas comerciales mediante servicios backend trazables, colas de reintento ante contingencias y conciliación automática de datos maestros.',
    actionTopic: 'Integraciones, APIs y ecosistema ERP',
    terminalMeta: {
      from: 'ORIGEN // ERP & BODEGA',
      to: 'DESTINO // PORTAL COMERCIAL & BI',
      subject: 'BUS DE INTEGRACIÓN LSOFT — TRAZABILIDAD ACTIVA',
    },
    terminalLines: [
      { prefix: 'CONECTOR:', token: 'SAP / Softland / Dynamics 365 Sync', hi: true },
      { prefix: 'VALIDACIÓN:', token: 'Esquema verificado · Latencia 68ms', hi: true },
      { prefix: 'RESILIENCIA:', token: 'Cola de reintentos + Log de auditoría', hi: false },
      { prefix: 'FORMATO:', token: 'REST API · Webhooks · Web Services', hi: false },
      { prefix: 'RESULTADO:', token: 'Fuente única de información gerencial', hi: true },
    ],
  },
  {
    id: 'cloud',
    tab: 'Cloud y CI/CD',
    kicker: 'INFRAESTRUCTURA & DEVOPS',
    heading: 'Despliegues predecibles y arquitectura multicloud controlada.',
    copy: 'Diseñamos, migramos y operamos cargas sobre Microsoft Azure, AWS Serverless y Google Cloud. Automatizamos sus puestas en producción con pipelines CI/CD, separación estricta de ambientes y rollback seguro.',
    actionTopic: 'Cloud, servidores y despliegue continuo',
    terminalMeta: {
      from: 'REPOSITORIO // AZURE DEVOPS & GITHUB',
      to: 'PRODUCCIÓN // AZURE · AWS · DOCKER',
      subject: 'PIPELINE CI/CD — ENTREGA AUTOMATIZADA',
    },
    terminalLines: [
      { prefix: 'BUILD & QA:', token: 'Tests de integración aprobados', hi: true },
      { prefix: 'CLOUD:', token: 'Microsoft Azure · AWS Lambda & S3', hi: true },
      { prefix: 'SERVIDORES:', token: 'Ubuntu Linux · Windows Server · Docker', hi: false },
      { prefix: 'SECRETOS:', token: 'Azure Key Vault · Políticas AWS IAM', hi: true },
      { prefix: 'DESPLIEGUE:', token: 'Release sin caída · Rollback inmediato', hi: false },
    ],
  },
  {
    id: 'datos',
    tab: 'Datos SQL y Seguridad',
    kicker: 'RENDIMIENTO & RESGUARDO',
    heading: 'Bases de datos veloces, seguras y acompañadas en el tiempo.',
    copy: 'Optimizamos consultas SQL lentas, modelamos esquemas preparados para alto volumen, endurecemos permisos e identidades corporativas y proveemos soporte evolutivo continuo después del lanzamiento.',
    actionTopic: 'Datos SQL, seguridad y soporte evolutivo',
    terminalMeta: {
      from: 'MOTOR // SQL SERVER & POSTGRESQL',
      to: 'GOBERNANZA // HARDENING & SOPORTE SLA',
      subject: 'AUDITORÍA DE DATOS Y CONTINUIDAD OPERACIONAL',
    },
    terminalLines: [
      { prefix: 'TUNING SQL:', token: 'Índices y procedimientos optimizados', hi: true },
      { prefix: 'RESPALDOS:', token: 'Backups automáticos y pruebas de restore', hi: true },
      { prefix: 'SEGURIDAD:', token: 'Permisos mínimos · Auditoría de accesos', hi: true },
      { prefix: 'MOTORES:', token: 'SQL Server · PostgreSQL · MySQL · Firestore', hi: false },
      { prefix: 'EVOLUCIÓN:', token: 'Mesa técnica LSOFT · Mejoras continuas', hi: false },
    ],
  },
];

export default function CapabilitiesInspector({ onInquireTopic }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [scanRow, setScanRow] = useState(0);
  const [rowLocked, setRowLocked] = useState(false);
  const [autoCycleTabs, setAutoCycleTabs] = useState(true);

  const tabsTrackRef = useRef(null);
  const tabBtnRefs = useRef([]);
  const [clipStyle, setClipStyle] = useState({ clipPath: 'inset(0 75% 0 0)' });

  const updateClip = useCallback(() => {
    const track = tabsTrackRef.current;
    const btn = tabBtnRefs.current[activeIdx];
    if (!track || !btn) return;
    const w = track.offsetWidth;
    const h = track.offsetHeight;
    if (w <= 0 || h <= 0) return;

    const topPct = ((btn.offsetTop / h) * 100).toFixed(2);
    const leftPct = ((btn.offsetLeft / w) * 100).toFixed(2);
    const rightPct = ((Math.max(0, w - (btn.offsetLeft + btn.offsetWidth)) / w) * 100).toFixed(2);
    const bottomPct = ((Math.max(0, h - (btn.offsetTop + btn.offsetHeight)) / h) * 100).toFixed(2);

    setClipStyle({
      clipPath: `inset(${topPct}% ${rightPct}% ${bottomPct}% ${leftPct}%)`,
    });
  }, [activeIdx]);

  useEffect(() => {
    updateClip();
    window.addEventListener('resize', updateClip);
    return () => window.removeEventListener('resize', updateClip);
  }, [updateClip]);

  const selectTab = useCallback(
    (nextIdx, isManual = false) => {
      if (isManual) setAutoCycleTabs(false);
      setDirection(nextIdx >= activeIdx ? 1 : -1);
      setActiveIdx(nextIdx);
      setScanRow(0);
    },
    [activeIdx]
  );

  // Ciclo suave por las 5 filas del documento técnico
  useEffect(() => {
    if (rowLocked) return;
    const id = setInterval(() => {
      setScanRow((prev) => (prev + 1) % 5);
    }, 1250);
    return () => clearInterval(id);
  }, [rowLocked, activeIdx]);

  // Avance automático entre capacidades cada 6.5s hasta que el usuario elija una pestaña
  useEffect(() => {
    if (!autoCycleTabs) return;
    const id = setInterval(() => {
      setDirection(1);
      setActiveIdx((prev) => (prev + 1) % INSPECTOR_TABS.length);
      setScanRow(0);
    }, 6500);
    return () => clearInterval(id);
  }, [autoCycleTabs]);

  const current = INSPECTOR_TABS[activeIdx];

  return (
    <section className="inspector-sec" id="capacidades">
      <div className="arch-wrap">
        <div className="inspector-sec__head">
          <span className="spec-chip">EL PROCESO TÉCNICO</span>
          <h2>Ingeniería por Capacidad</h2>
        </div>

        <div className="inspector-box">
          <div className="inspector-box__split">
            {/* Panel izquierdo: transición direccional suave con mask/blur */}
            <div
              className="inspector-left"
              key={`${current.id}-left`}
              style={{ '--slide-dir': direction }}
            >
              <div className="inspector-left__margin" aria-hidden="true" />
              <div className="inspector-left__content">
                <span className="inspector-kicker">{current.kicker}</span>
                <h3>{current.heading}</h3>
                <p>{current.copy}</p>
                <button
                  type="button"
                  className="inspector-link"
                  onClick={() => onInquireTopic(current.actionTopic)}
                >
                  Consultar esta capacidad con LSOFT →
                </button>
              </div>
            </div>

            {/* Panel derecho: Terminal Blueprint Cobalto con haz de escaneo y verificación */}
            <div className="inspector-right">
              <CobaltShaderCanvas density="compact" />

              <div
                className="blueprint-doc"
                key={`${current.id}-right`}
                style={{ '--slide-dir': direction }}
                onPointerLeave={() => setRowLocked(false)}
              >
                <div className="blueprint-doc__scan" aria-hidden="true" />

                <div className="blueprint-doc__meta">
                  <div>
                    <span>DESDE:</span>
                    <strong>{current.terminalMeta.from}</strong>
                  </div>
                  <div>
                    <span>HACIA:</span>
                    <strong>{current.terminalMeta.to}</strong>
                  </div>
                  <div>
                    <span>PROCESO:</span>
                    <strong>{current.terminalMeta.subject}</strong>
                  </div>
                </div>

                <div className="blueprint-doc__body">
                  {current.terminalLines.map((line, i) => {
                    const isScanning = i === scanRow;
                    const isVerified = i <= scanRow;
                    return (
                      <div
                        key={line.prefix}
                        className={`bp-token-row ${isScanning ? 'is-scanning' : ''}`}
                        onPointerEnter={() => {
                          setRowLocked(true);
                          setScanRow(i);
                        }}
                      >
                        <span className={`bp-token-check ${isVerified ? 'is-ok' : ''}`} aria-hidden="true">
                          <Check size={11} strokeWidth={2.5} />
                        </span>
                        <span className="bp-token-row__key">{line.prefix}</span>
                        <span
                          className={`bp-token-row__val ${line.hi ? 'is-boxed' : ''} ${
                            isScanning ? 'is-lit' : ''
                          }`}
                        >
                          {line.token}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Barra inferior con indicador deslizante clip-path en doble capa (emil-design-eng) */}
          <div
            className="inspector-tabs"
            ref={tabsTrackRef}
            role="tablist"
            aria-label="Capacidades LSOFT"
          >
            {INSPECTOR_TABS.map((item, idx) => (
              <button
                key={item.id}
                ref={(el) => {
                  tabBtnRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={idx === activeIdx}
                className="inspector-tab"
                onClick={() => selectTab(idx, true)}
              >
                <span>{item.tab}</span>
              </button>
            ))}

            {/* Capa activa recortada por clip-path que se desliza suavemente entre pestañas */}
            <div className="inspector-tabs__overlay" style={clipStyle} aria-hidden="true">
              {INSPECTOR_TABS.map((item) => (
                <div key={item.id} className="inspector-tab inspector-tab--active">
                  <span className="inspector-tab__ticks">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>{item.tab}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
