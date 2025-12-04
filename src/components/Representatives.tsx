import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Person } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';

const PersonCard: React.FC<{ person: Person }> = ({ person }) => (
  <div className="bg-gray-850/50 border border-gray-800 rounded-lg p-4 flex items-center gap-4">
    <img src={person.image} alt={person.name} className="w-12 h-12 rounded-full object-cover" />
    <div>
      <h4 className="font-semibold text-white">{person.name}</h4>
      <p className="text-gray-400 text-sm">{person.role}</p>
    </div>
  </div>
);

export const Representatives: React.FC = () => {
  const { data: allRepresentatives, loading, error } = useSupabaseData<Person>('representatives');

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando representantes...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!allRepresentatives || allRepresentatives.length === 0) return <div className="text-center py-8 text-gray-400">No hay representantes disponibles.</div>;

  // Filtrar para mostrar solo algunos en la HomePage
  const presidents = allRepresentatives.filter(p => p.role.includes('Presidente')).slice(0, 4);
  const members = allRepresentatives.filter(p => !p.role.includes('Presidente')).slice(0, 4);

  return (
    <section id="presidentes" className="py-8">
      <div className="mb-8">
        <p className="text-gray-400 text-lg">Conoce a los representantes de cada semestre y los miembros activos</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Semester Presidents */}
        <div>
          <SectionHeader title="Presidentes de Semestre" actionText="Ver todos" actionPath="/presidentes" />
          <div className="flex flex-col gap-3">
            {presidents.map(p => <PersonCard key={p.id} person={p} />)}
          </div>
        </div>

        {/* Center Members */}
        <div>
          <SectionHeader title="Miembros del Centro Interno" actionText="Ver lista completa" actionPath="/presidentes" />
          <div className="flex flex-col gap-3">
            {members.map(m => <PersonCard key={m.id} person={m} />)}
          </div>
        </div>
      </div>
    </section>
  );
};