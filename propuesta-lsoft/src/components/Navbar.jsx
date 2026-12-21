import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { WHATSAPP_URL } from '../data/lsoftData';
import LsoftLogo from './LsoftLogo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [glider, setGlider] = useState({ left: 0, width: 0, visible: false });
  const navRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkEnter = (e) => {
    const link = e.currentTarget;
    setGlider({
      left: link.offsetLeft,
      width: link.offsetWidth,
      visible: true,
    });
  };

  const handleNavLeave = () => {
    setGlider((prev) => ({ ...prev, visible: false }));
  };

  const close = () => setMobileOpen(false);

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>

      <header className={`arch-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="arch-wrap arch-nav__inner">
          <a href="#inicio" className="arch-nav__brand" aria-label="LSOFT Servicios Informáticos">
            <LsoftLogo variant="light" width={148} />
          </a>

          <nav
            ref={navRef}
            className="arch-nav__links"
            aria-label="Navegación principal"
            onPointerLeave={handleNavLeave}
          >
            {/* Indicador deslizante estilo diseño de ingeniería (emil-design-eng) */}
            <span
              className={`arch-nav__glider ${glider.visible ? 'is-visible' : ''}`}
              aria-hidden="true"
              style={{
                width: `${glider.width}px`,
                transform: `translate3d(${glider.left}px, 0, 0)`,
              }}
            />

            <a href="#boveda" onPointerEnter={handleLinkEnter} onFocus={handleLinkEnter}>
              Sistemas
            </a>
            <a href="#modalidades" onPointerEnter={handleLinkEnter} onFocus={handleLinkEnter}>
              Modalidades
            </a>
            <a href="#ejecucion" onPointerEnter={handleLinkEnter} onFocus={handleLinkEnter}>
              Método
            </a>
            <a href="#capacidades" onPointerEnter={handleLinkEnter} onFocus={handleLinkEnter}>
              Capacidades
            </a>
            <a href="#ecosistema" onPointerEnter={handleLinkEnter} onFocus={handleLinkEnter}>
              Ecosistema
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-nav__wsp"
              onPointerEnter={handleLinkEnter}
              onFocus={handleLinkEnter}
            >
              <span>WhatsApp</span>
              <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
            </a>
          </nav>

          <div className="arch-nav__cta-wrap">
            <a href="#contacto" className="arch-btn arch-btn--sm">
              <span className="arch-btn__hatch" aria-hidden="true" />
              <span className="arch-btn__label">Evaluar requerimiento</span>
            </a>
          </div>

          <button
            type="button"
            className="arch-nav__burger"
            aria-label={mobileOpen ? 'Cerrar navegación' : 'Abrir navegación'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <div className={`arch-mobile ${mobileOpen ? 'is-open' : ''}`} aria-hidden={!mobileOpen}>
        <div className="arch-mobile__inner">
          <a href="#boveda" onClick={close}>
            Sistemas e integración
          </a>
          <a href="#modalidades" onClick={close}>
            Modalidades de trabajo
          </a>
          <a href="#ejecucion" onClick={close}>
            Etapas de ejecución
          </a>
          <a href="#capacidades" onClick={close}>
            Ingeniería por capacidad
          </a>
          <a href="#ecosistema" onClick={close}>
            Ecosistema tecnológico
          </a>
          <a href="#contacto" onClick={close}>
            Contacto
          </a>
          <div className="arch-mobile__actions">
            <a href="#contacto" className="arch-btn arch-btn--full" onClick={close}>
              <span className="arch-btn__label">Evaluar requerimiento</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
