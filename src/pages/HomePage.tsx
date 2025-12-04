import React from 'react';
import { WhatsAppGroups } from '../components/WhatsAppGroups';
import { Meetings } from '../components/Meetings';
import { Schedules } from '../components/Schedules';
import { Representatives } from '../components/Representatives';
import { ScientificSociety } from '../components/ScientificSociety';

export const HomePage: React.FC = () => {
  return (
    <>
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
    </>
  );
};