import React from 'react';
import { Person } from '../types';
import { SectionHeader } from '../components/SectionHeader';
import { Phone } from 'lucide-react';
import { useSupabaseData } from '../hooks/useSupabaseData';

const RepresentativeCard: React.FC<{ person: Person }> = ({ person }) => (
  <div className="bg-gray-850/50 border border-gray-800 rounded-lg p-5 flex items-center gap-4 hover:bg-gray-800 transition-colors">
    <img src={person.image} alt={person.name} className="w-16 h-16 rounded-full object-cover" />
    <div className="flex-1">
      <h3 className="font-semibold text-white">{person.name}</h3>
      <p className="text-gray-400 text-sm">{person.role}</p>
      {person.phone && (
        <a href={`tel:${person.phone}`} className="flex items-center gap-2 text-sm text-[#0ea5e9] hover:underline mt-1">
          <Phone size={16} />
          <span>{person.phone}</span>
        </a>
      )}
    </div>
  </div>
);

export const AllRepresentativesPage: React.FC = () => {
  const { data: allRepresentatives, loading, error } = useSupabaseData<Person>('representatives');

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los presidentes y miembros...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!allRepresentatives || allRepresentatives.length === 0) return <div className="text-center py-8 text-gray-400">No hay presidentes ni miembros disponibles.</div>;

  return (
    <div className="py-8">
      <SectionHeader title="Todos los Presidentes y Miembros" subtitle="Conoce a los líderes de cada semestre y los miembros del centro interno." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allRepresentatives.map((person) => (
          <RepresentativeCard key={person.id} person={person} />
        ))}
      </div>
    </div>
  );
};