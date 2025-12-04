import React from 'react';
import { SectionHeader } from './SectionHeader';
import { WhatsAppGroup } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';

export const WhatsAppGroups: React.FC = () => {
  const { data: groups, loading, error } = useSupabaseData<WhatsAppGroup>('whatsapp_groups');

  const handleJoinGroup = (group: WhatsAppGroup) => {
    if (group.link) {
      window.open(group.link, '_blank');
    } else {
      console.warn('No link available for this WhatsApp group.');
    }
  };

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando grupos de WhatsApp...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!groups || groups.length === 0) return <div className="text-center py-8 text-gray-400">No hay grupos de WhatsApp disponibles.</div>;

  // Mostrar solo los primeros 4 grupos en la HomePage
  const displayedGroups = groups.slice(0, 4);

  return (
    <section id="whatsapp" className="py-8">
      <SectionHeader title="Grupos de WhatsApp por Semestre" actionText="Ver todos" actionPath="/whatsapp" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayedGroups.map((group) => (
          <div key={group.id} className="bg-gray-850/50 hover:bg-gray-800 transition-colors border border-gray-800 rounded-lg p-5 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white mb-1">{group.semester}</h3>
              <p className="text-gray-400 text-sm">{group.description}</p>
            </div>
            <button 
              onClick={() => handleJoinGroup(group)}
              className="bg-white text-black text-sm font-medium px-4 py-2 rounded hover:bg-gray-200 transition-colors"
            >
              Unirse
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};