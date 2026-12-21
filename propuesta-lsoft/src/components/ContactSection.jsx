import React, { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle2 } from 'lucide-react';
import { WHATSAPP_URL } from '../data/lsoftData';

const TOPIC_OPTIONS = [
  'Software a medida y modernización legacy',
  'Integraciones, APIs y ecosistema ERP',
  'Cloud, servidores y despliegue continuo',
  'Datos SQL, seguridad y soporte evolutivo',
  'Proyecto llave en mano',
  'Célula o especialistas integrados',
  'Soporte evolutivo y continuidad',
  'Consulta general',
];

export default function ContactSection({ preselectedTopic }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    topic: TOPIC_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!preselectedTopic) return;
    const match =
      TOPIC_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselectedTopic.toLowerCase().slice(0, 12))
      ) || preselectedTopic;
    setForm((prev) => ({ ...prev, topic: match }));
    setSubmitted(false);
  }, [preselectedTopic]);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Indique su nombre y apellido.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Ingrese un correo corporativo válido.';
    }
    if (!form.message.trim() || form.message.trim().length < 8) {
      next.message = 'Describa brevemente el requerimiento de su organización.';
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm((prev) => ({ ...prev, name: '', company: '', email: '', message: '' }));
  };

  const topicChoices = TOPIC_OPTIONS.includes(form.topic)
    ? TOPIC_OPTIONS
    : [form.topic, ...TOPIC_OPTIONS];

  return (
    <section className="monument-close" id="contacto">
      {/* Mitad superior papel arquitectónico, mitad inferior obsidiana con bloques de datos animados (estilo replay.ai) */}
      <div className="monument-close__horizon" aria-hidden="true">
        {/* Clusters de bloques de telemetría animados */}
        <div className="pixel-cluster pixel-cluster--tl">
          <i className="c-teal" />
          <i className="c-cyan" />
          <i className="c-cobalt" />
          <i className="c-slate" />
        </div>
        <div className="pixel-cluster pixel-cluster--tr">
          <i className="c-cyan" />
          <i className="c-teal" />
          <i className="c-cobalt" />
        </div>
        <div className="pixel-cluster pixel-cluster--bl">
          <i className="c-cyan" />
          <i className="c-cobalt" />
          <i className="c-teal" />
          <i className="c-slate" />
        </div>
      </div>

      <div className="arch-wrap monument-close__wrap">
        <div className="monument-card">
          <div className="monument-card__head">
            <span className="spec-chip">CONVERSEMOS</span>
            <h2>Evalúe el próximo paso tecnológico de su organización</h2>
            <p>
              Atención directa por ingeniería senior de LSOFT para revisar alcance, sistemas
              involucrados y la modalidad de ejecución más conveniente.
            </p>
          </div>

          <form className="monument-form" onSubmit={handleSubmit} noValidate>
            <div className="monument-form__row3">
              <div className="m-field">
                <label htmlFor="m-name">Nombre y apellido</label>
                <input
                  id="m-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="m-field__err">{errors.name}</span>}
              </div>

              <div className="m-field">
                <label htmlFor="m-company">Empresa</label>
                <input
                  id="m-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={form.company}
                  onChange={handleChange}
                />
              </div>

              <div className="m-field">
                <label htmlFor="m-email">Correo corporativo</label>
                <input
                  id="m-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <span className="m-field__err">{errors.email}</span>}
              </div>
            </div>

            <div className="monument-form__row2">
              <div className="m-field">
                <label htmlFor="m-topic">Capacidad o modalidad</label>
                <select id="m-topic" name="topic" value={form.topic} onChange={handleChange}>
                  {topicChoices.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="m-field">
                <label htmlFor="m-message">Contexto o requerimiento</label>
                <input
                  id="m-message"
                  name="message"
                  type="text"
                  placeholder="Ej. Integración ERP, modernización de plataforma o célula TI..."
                  value={form.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="m-field__err">{errors.message}</span>}
              </div>
            </div>

            <div className="monument-form__actions">
              <button type="submit" className="arch-btn arch-btn--lg">
                <span className="arch-btn__hatch" aria-hidden="true" />
                <span className="arch-btn__label">Enviar requerimiento a LSOFT</span>
              </button>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="monument-wsp"
              >
                <MessageCircle size={17} strokeWidth={1.9} />
                <span>WhatsApp directo (+56 9 9537 7845)</span>
              </a>
            </div>

            {submitted && (
              <div className="monument-confirm" role="status" aria-live="polite">
                <CheckCircle2 size={17} strokeWidth={2.2} />
                <span>
                  Requerimiento recibido. Nuestro equipo técnico se pondrá en contacto con usted a
                  la brevedad.
                </span>
              </div>
            )}
          </form>

          <div className="monument-card__foot">
            <span>PROCESO: DIAGNÓSTICO → ARQUITECTURA → INGENIERÍA → CONTINUIDAD</span>
            <span>LSOFT-CL // 18+ AÑOS DE TRAYECTORIA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
