import React from 'react';
import { Navbar } from './components/Navbar';
import { WhatsAppGroups } from './components/WhatsAppGroups';
import { Meetings } from './components/Meetings';
import { Schedules } from './components/Schedules';
import { Representatives } from './components/Representatives';
import { ScientificSociety } from './components/ScientificSociety';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white font-sans selection:bg-[#0ea5e9] selection:text-white">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-20">
        
        {/* Hero Section (Text Only based on screenshots) */}
        <section className="text-center py-16 space-y-6">
           <div className="mx-auto w-24 h-24 bg-gray-800 rounded-2xl mb-6 shadow-2xl flex items-center justify-center opacity-50">
             {/* Placeholder for a logo or abstract shape if needed, keeping it subtle as per dark UI */}
           </div>
           <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white font-['Inter']">
             Centro Interno Ing en Sistemas
           </h1>
           <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
             Plataforma centralizada para estudiantes de Ingeniería en Sistemas de UAGRM. Accede a grupos de WhatsApp, horarios oficiales, anuncios de reuniones y contactos clave de tu semestre.
           </p>
        </section>

        <WhatsAppGroups />
        <Meetings />
        <Schedules />
        <Representatives />
        <ScientificSociety />
        
      </main>

      <Footer />
    </div>
  );
}

export default App;