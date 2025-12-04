import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { Researcher } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';

export const AllScientificSocietyPage: React.FC = () => {
  const { data: allResearchers, loading, error } = useSupabaseData<Researcher>('scientific_society_researchers');

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los miembros de la sociedad científica...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!allResearchers || allResearchers.length === 0) return <div className="text-center py-8 text-gray-400">No hay miembros de la sociedad científica disponibles.</div>;

  return (
    <div className="py-8">
      <SectionHeader title="Todos los Miembros de la Sociedad Científica" subtitle="Aquí se muestra una lista completa de todos los investigadores y sus temas." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allResearchers.map((person) => (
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
    </div>
  );
};