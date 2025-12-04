import React from 'react';
import { WhatsAppGroup } from '../types';
import { SectionHeader } from '../components/SectionHeader';
import { useSupabaseData } from '../hooks/useSupabaseData';

export const AllWhatsAppGroupsPage: React.FC = () => {
  const { data: allWhatsAppGroups, loading, error } = useSupabaseData<WhatsAppGroup>('whatsapp_groups');

  const handleJoinGroup = (group: WhatsAppGroup) => {
    if (group.link) {
      window.open(group.link, '_blank');
    } else {
      console.warn('No link available for this WhatsApp group.');
    }
  };

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los grupos de WhatsApp...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!allWhatsAppGroups || allWhatsAppGroups.length === 0) return <div className="text-center py-8 text-gray-400">No hay grupos de WhatsApp disponibles.</div>;

  return (
    <div className="py-8">
      <SectionHeader title="Todos los Grupos de WhatsApp" subtitle="Encuentra y únete a los grupos de WhatsApp de tu semestre." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allWhatsAppGroups.map((group) => (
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
    </div>
  );
};