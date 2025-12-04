import React from 'react';
import { Person } from '../types';
import { SectionHeader } from '../components/SectionHeader';
import { Phone } from 'lucide-react';

const allRepresentatives: Person[] = [
  { id: '1', name: 'Ana García', role: 'Presidente Primer Semestre', image: 'https://picsum.photos/100/100?random=1', phone: '+59170000001' },
  { id: '2', name: 'Luis Fernández', role: 'Presidente Segundo Semestre', image: 'https://picsum.photos/100/100?random=2', phone: '+59170000002' },
  { id: '3', name: 'Sofía Rodríguez', role: 'Presidente Tercer Semestre', image: 'https://picsum.photos/100/100?random=3', phone: '+59170000003' },
  { id: '4', name: 'Carlos Pérez', role: 'Presidente Cuarto Semestre', image: 'https://picsum.photos/100/100?random=4', phone: '+59170000004' },
  { id: '5', name: 'Valeria López', role: 'Presidente Quinto Semestre', image: 'https://picsum.photos/100/100?random=5', phone: '+59170000005' },
  { id: '6', name: 'Diego Martínez', role: 'Presidente Sexto Semestre', image: 'https://picsum.photos/100/100?random=6', phone: '+59170000006' },
  { id: '7', name: 'Camila Sánchez', role: 'Presidente Séptimo Semestre', image: 'https://picsum.photos/100/100?random=7', phone: '+59170000007' },
  { id: '8', name: 'Javier González', role: 'Presidente Octavo Semestre', image: 'https://picsum.photos/100/100?random=8', phone: '+59170000008' },
  { id: '9', name: 'Mariana Díaz', role: 'Presidente Noveno Semestre', image: 'https://picsum.photos/100/100?random=9', phone: '+59170000009' },
  { id: '10', name: 'Ricardo Castro', role: 'Presidente Décimo Semestre', image: 'https://picsum.photos/100/100?random=10', phone: '+59170000010' },
  // Miembros adicionales del centro interno
  { id: '11', name: 'Elena Vargas', role: 'Secretaria General', image: 'https://picsum.photos/100/100?random=11', phone: '+59170000011' },
  { id: '12', name: 'Pedro Rojas', role: 'Encargado de Eventos', image: 'https://picsum.photos/100/100?random=12', phone: '+59170000012' },
];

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