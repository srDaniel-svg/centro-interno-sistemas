import React from 'react';
import { SectionHeader } from './SectionHeader';
import { WhatsAppGroup } from '../types';

const groups: WhatsAppGroup[] = [
  { id: '1', semester: 'Cuarto Semestre', description: 'WhatsApp group for Cuarto Semestre students', link: 'https://chat.whatsapp.com/example1' },
  { id: '2', semester: 'Cuarto Semestre', description: 'Discussion forum for Cuarto Semestre', link: 'https://chat.whatsapp.com/example2' },
  { id: '3', semester: 'Décimo Semestre', description: 'WhatsApp group for Décimo Semestre students', link: 'https://chat.whatsapp.com/example3' },
  { id: '4', semester: 'Décimo Semestre', description: 'Discussion forum for Décimo Semestre', link: 'https://chat.whatsapp.com/example4' },
];

export const WhatsAppGroups: React.FC = () => {
  const handleJoinGroup = (group: WhatsAppGroup) => {
    console.log(`Intentando unirse al grupo: ${group.semester} - ${group.description}`);
    window.open(group.link, '_blank'); // Abrir el enlace de WhatsApp en una nueva pestaña
  };

  return (
    <section id="whatsapp" className="py-8">
      <SectionHeader title="Grupos de WhatsApp por Semestre" actionText="Ver todos" actionPath="/whatsapp" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {groups.map((group) => (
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