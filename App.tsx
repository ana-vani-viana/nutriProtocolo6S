import React from 'react';
import Hero from './components/Hero';
import Schedule from './components/Schedule';
import Method from './components/Method';
import Transformation from './components/Transformation';
import SocialProof from './components/SocialProof';
import Offer from './components/Offer';
import FAQ from './components/FAQ';
import StickyCTA from './components/StickyCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-x-hidden">
      <Hero />
      <Schedule />
      <Method />
      <SocialProof />
      <Transformation />
      <Offer />
      <FAQ />
      <Footer />
      <StickyCTA />
    </div>
  );
}

const Footer = () => (
  <footer className="bg-secondary text-white py-8 text-center">
    <div className="container mx-auto px-4">
      <p className="opacity-90 text-sm">
        © {new Date().getFullYear()} Protocolo 6 Semanas. Todos os direitos reservados.
      </p>
      <p className="text-xs mt-2 opacity-70">
        Este produto não substitui o parecer médico profissional.
      </p>
    </div>
  </footer>
);