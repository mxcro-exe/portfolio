import React, { useState } from 'react';
import { CyberBackground3D } from './components/CyberBackground3D';
import { Navbar } from './components/Navbar';
import { ScrollReveal } from './components/ScrollReveal';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Experience } from './components/Experience';
import { EducationAchievements } from './components/EducationAchievements';
import { Contact } from './components/Contact';
import { CertificateModal } from './components/CertificateModal';

export const App: React.FC = () => {
  const [activeCertificate, setActiveCertificate] = useState<string | null>(null);

  return (
    <div className="portfolio-app-root">
      {/* 3D Holographic Wireframe Icosahedron & Plexus Background */}
      <CyberBackground3D />

      {/* Scroll Reveal Watcher */}
      <ScrollReveal />

      {/* Top Navbar */}
      <Navbar />

      {/* Main Content */}
      <main id="main-content" className="main-content-flow">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications onViewCertificate={(id) => setActiveCertificate(id)} />
        <Experience onViewCertificate={(type) => setActiveCertificate(type)} />
        <EducationAchievements />
        <Contact />
      </main>

      {/* Certificate Viewer Lightbox */}
      <CertificateModal
        certId={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />
    </div>
  );
};

export default App;
