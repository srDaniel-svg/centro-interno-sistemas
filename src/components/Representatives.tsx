import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Person } from '../types';

const presidents: Person[] = [
  { id: '1', name: 'Maya Liu', role: 'Cuarto Semestre', image: 'https://picsum.photos/100/100?random=1', phone: '+59170000001' },
  { id: '2', name: 'Ethan Johnson', role: 'Décimo Semestre', image: 'https://picsum.photos/100/100?random=2', phone: '+59170000002' },
  { id: '3', name: 'Bianca Torres', role: 'Noveno Semestre', image: 'https://picsum.photos/100/100?random=3', phone: '+59170000003' },
  { id: '4', name: 'Rafael Conte', role: 'Octavo Semestre', image: 'https://picsum.photos/100/100?random=4', phone: '+59170000004' },
];

const members: Person[] = [
  { id: '5', name: 'Gwen Mcallister', role: 'Activity Lead', image: 'https://picsum.photos/100/100?random=5', phone: '+59170000005' },
  { id: '6', name: 'Eva Cooper', role: 'Communication Leader', image: 'https://picsum.photos/100/100?random=6', phone: '+59170000006' },
  { id: '7', name: 'Lucas Rivera', role: 'Coordinator', image: 'https://picsum.photos/100/100?random=7', phone: '+59170000007' },
  { id: '8', name: 'Isabella Garcia', role: 'Event Planner', image: 'https://picsum.photos/100/100?random=8', phone: '+59170000008' },
];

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