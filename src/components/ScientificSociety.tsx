import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Researcher } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';

export const ScientificSociety: React.FC = () => {
  const { data: researchers, loading, error } = useSupabaseData<Researcher>('scientific_society_researchers');

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando miembros de la sociedad científica...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!researchers || researchers.length === 0) return <div className="text-center py-8 text-gray-400">No hay miembros de la sociedad científica disponibles.</div>;

  // Mostrar solo los primeros 3 investigadores en la HomePage
  const displayedResearchers = researchers.slice(0, 3);

  return (
    <section id="sociedad" className="py-8">
      <SectionHeader 
        title="Sociedad Científica" 
        subtitle="Estudiantes involucrados en investigación y proyectos académicos avanzados"
        actionText="Ver todos los miembros" 
        actionPath="/sociedad"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {displayedResearchers.map((person) => (
          <div key={person.id} className="bg-gray-850/30 border border-gray-800 rounded-xl p-6 flex flex-col items-center text-center hover:bg-gray-800 transition-colors">
            <div className="mb-4 p-1 rounded-full border-2 border-gray-700">
               <img src={person.image} alt={person.name} className="w-16 h-16 rounded-full object-cover" />
            </div>
            <h3 className="font-bold text-white text-lg">{person.name}</h3>
            <p className="text-gray-400 text-sm mb-6">{person.role}</p>
            <span className="bg-gray-800 text-gray-300 text-xs px-4 py-2 rounded-full w-full border border-gray-700">
              {person.topic}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};