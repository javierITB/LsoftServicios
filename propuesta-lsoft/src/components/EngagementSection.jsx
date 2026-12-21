import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/lsoftData';
import Reveal from './Reveal';

export default function EngagementSection({ onInquireTopic }) {
  return (
    <section className="section section--grid-light" id="modalidades">
      <div className="wrap">
        <Reveal className="section-head">
          <h2>Modalidades de colaboración adaptadas a su estructura interna.</h2>
          <p>
            Puede delegar un proyecto completo llave en mano, reforzar su área de TI con
            especialistas respaldados por LSOFT o asegurar soporte evolutivo continuo.
          </p>
        </Reveal>

        <div className="models-grid">
          {ENGAGEMENT_MODELS.map((model, idx) => (
            <Reveal key={model.id} delay={idx * 65} className="model-reveal">
            <article
              className={`model-card ${model.featured ? 'model-card--featured' : ''}`}
            >
              <div className="model-card__inner">
                <div className="model-card__top">
                  <span className="model-card__meta">{model.meta}</span>
                  <h3>{model.title}</h3>
                  <p>{model.description}</p>
                </div>

                <ul className="model-card__list">
                  {model.points.map((pt) => (
                    <li key={pt}>
                      <Check size={15} strokeWidth={2.3} aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${model.featured ? 'btn--primary' : 'btn--outline'} btn--full`}
                  onClick={() => onInquireTopic(model.title)}
                >
                  <span>{model.ctaLabel}</span>
                  <ArrowRight size={16} strokeWidth={2} className="btn-arrow" aria-hidden="true" />
                </button>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
