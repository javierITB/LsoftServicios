import React from 'react';
import { WHATSAPP_URL } from '../data/lsoftData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="r-footer">
      <div className="arch-wrap r-footer__inner">
        <div className="r-footer__cols">
          <div className="r-footer__col">
            <h4>01 Capacidades</h4>
            <a href="#capacidades">Software a medida</a>
            <a href="#capacidades">Modernización legacy</a>
            <a href="#capacidades">Integraciones ERP</a>
            <a href="#capacidades">Cloud &amp; CI/CD</a>
          </div>

          <div className="r-footer__col">
            <h4>02 Modalidades</h4>
            <a href="#modalidades">Proyecto llave en mano</a>
            <a href="#modalidades">Célula dedicada</a>
            <a href="#modalidades">Especialistas TI</a>
            <a href="#modalidades">Soporte evolutivo</a>
          </div>

          <div className="r-footer__col">
            <h4>03 Ecosistema</h4>
            <a href="#ecosistema">Microsoft Azure &amp; 365</a>
            <a href="#ecosistema">AWS Serverless</a>
            <a href="#ecosistema">.NET · React · Python</a>
            <a href="#ecosistema">SQL Server &amp; PostgreSQL</a>
          </div>

          <div className="r-footer__col">
            <h4>04 Contacto</h4>
            <a href="#contacto">Formulario ejecutivo</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              WhatsApp +56 9 9537 7845
            </a>
            <span>Santiago de Chile</span>
          </div>
        </div>

        {/* Marca monumental editorial estilo replay.ai */}
        <div className="r-footer__watermark" aria-hidden="true">
          LSOFT
        </div>

        <div className="r-footer__legal">
          <span>&copy; {year} LSOFT SERVICIOS INFORMÁTICOS. TODOS LOS DERECHOS RESERVADOS.</span>
          <span>INGENIERÍA DE SOFTWARE · INTEGRACIONES · CONTINUIDAD</span>
        </div>
      </div>
    </footer>
  );
}
