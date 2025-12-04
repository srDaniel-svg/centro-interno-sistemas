import React from 'react';
import { WhatsAppGroups } from '../components/WhatsAppGroups'; // Importa el componente para mostrar grupos de WhatsApp.
import { Meetings } from '../components/Meetings'; // Importa el componente para mostrar reuniones.
import { Schedules } from '../components/Schedules'; // Importa el componente para mostrar horarios.
import { Representatives } from '../components/Representatives'; // Importa el componente para mostrar representantes.
import { ScientificSociety } from '../components/ScientificSociety'; // Importa el componente para mostrar la sociedad científica.

// El componente HomePage es la página principal de la aplicación.
// Muestra una sección de bienvenida y luego integra varios componentes de información.
export const HomePage: React.FC = () => {
  return (
    <>
      {/* Sección Hero: Es la parte superior de la página con un título y descripción. */}
      <section className="text-center py-16 space-y-6">
         {/* Placeholder para un logo o icono, con un estilo sutil en el fondo oscuro. */}
         <div className="mx-auto w-24 h-24 bg-gray-800 rounded-2xl mb-6 shadow-2xl flex items-center justify-center opacity-50">
           {/* Aquí podría ir un SVG o una imagen de logo si se desea. */}
         </div>
         {/* Título principal de la página. */}
         <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white font-['Inter']">
           Centro Interno Ing en Sistemas
         </h1>
         {/* Descripción de la plataforma. */}
         <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
           Plataforma centralizada para estudiantes de Ingeniería en Sistemas de UAGRM. Accede a grupos de WhatsApp, horarios oficiales, anuncios de reuniones y contactos clave de tu semestre.
         </p>
      </section>

      {/* Componentes que muestran información dinámica, cada uno en su propia sección. */}
      {/* Estos componentes obtienen sus datos de Supabase. */}
      <WhatsAppGroups /> {/* Muestra una lista de grupos de WhatsApp. */}
      <Meetings /> {/* Muestra las próximas reuniones. */}
      <Schedules /> {/* Muestra los horarios por semestre. */}
      <Representatives /> {/* Muestra los presidentes y miembros del centro. */}
      <ScientificSociety /> {/* Muestra los miembros de la sociedad científica. */}
    </>
  );
};