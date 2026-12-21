import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VaultSection from './components/VaultSection';
import CobaltScaleSection from './components/CobaltScaleSection';
import ExecutionStepsSection from './components/ExecutionStepsSection';
import CapabilitiesInspector from './components/CapabilitiesInspector';
import OrbitalEcosystemSection from './components/OrbitalEcosystemSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [preselectedTopic, setPreselectedTopic] = useState('');

  const handleInquireTopic = (topicLabel) => {
    setPreselectedTopic(topicLabel);
    const contactEl = document.getElementById('contacto');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      const firstInput = document.getElementById('m-name');
      if (firstInput) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 420);
      }
    }
  };

  return (
    <div className="arch-page">
      <Navbar />

      <main id="contenido-principal">
        <Hero />
        <VaultSection />
        <CobaltScaleSection onSelectModality={handleInquireTopic} />
        <ExecutionStepsSection />
        <CapabilitiesInspector onInquireTopic={handleInquireTopic} />
        <OrbitalEcosystemSection />
        <ContactSection preselectedTopic={preselectedTopic} />
      </main>

      <Footer />
    </div>
  );
}
