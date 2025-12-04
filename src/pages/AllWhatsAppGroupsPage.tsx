import React from 'react';
import { WhatsAppGroup } from '../types';
import { SectionHeader } from '../components/SectionHeader';

const allWhatsAppGroups: WhatsAppGroup[] = [
  { id: '1', semester: 'Primer Semestre', description: 'Grupo oficial de WhatsApp para el Primer Semestre', link: 'https://chat.whatsapp.com/primersemestre' },
  { id: '2', semester: 'Segundo Semestre', description: 'Grupo oficial de WhatsApp para el Segundo Semestre', link: 'https://chat.whatsapp.com/segundosemestre' },
  { id: '3', semester: 'Tercer Semestre', description: 'Grupo oficial de WhatsApp para el Tercer Semestre', link: 'https://chat.whatsapp.com/tercersemestre' },
  { id: '4', semester: 'Cuarto Semestre', description: 'Grupo oficial de WhatsApp para el Cuarto Semestre', link: 'https://chat.whatsapp.com/cuartosemestre' },
  { id: '5', semester: 'Quinto Semestre', description: 'Grupo oficial de WhatsApp para el Quinto Semestre', link: 'https://chat.whatsapp.com/quintosemestre' },
  { id: '6', semester: 'Sexto Semestre', description: 'Grupo oficial de WhatsApp para el Sexto Semestre', link: 'https://chat.whatsapp.com/sextosemestre' },
  { id: '7', semester: 'Séptimo Semestre', description: 'Grupo oficial de WhatsApp para el Séptimo Semestre', link: 'https://chat.whatsapp.com/septimosemestre' },
  { id: '8', semester: 'Octavo Semestre', description: 'Grupo oficial de WhatsApp para el Octavo Semestre', link: 'https://chat.whatsapp.com/octavosemestre' },
  { id: '9', semester: 'Noveno Semestre', description: 'Grupo oficial de WhatsApp para el Noveno Semestre', link: 'https://chat.whatsapp.com/novenosemestre' },
  { id: '10', semester: 'Décimo Semestre', description: 'Grupo oficial de WhatsApp para el Décimo Semestre', link: 'https://chat.whatsapp.com/decimosemestre' },
  { id: '11', semester: 'Primer Semestre', description: 'Ayuda y consultas para el Primer Semestre', link: 'https://chat.whatsapp.com/primersemestre_ayuda' },
  { id: '12', semester: 'Décimo Semestre', description: 'Proyectos de grado para el Décimo Semestre', link: 'https://chat.whatsapp.com/decimosemestre_proyectos' },
];

export const AllWhatsAppGroupsPage: React.FC = () => {
  const handleJoinGroup = (group: WhatsAppGroup) => {
    window.open(group.link, '_blank');
  };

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