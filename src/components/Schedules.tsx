import React from 'react';
import { BookOpen } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { Schedule } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';

export const Schedules: React.FC = () => {
  const { data: schedules, loading, error } = useSupabaseData<Schedule>('schedules');

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando horarios...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!schedules || schedules.length === 0) return <div className="text-center py-8 text-gray-400">No hay horarios disponibles.</div>;

  // Mostrar solo los primeros 6 horarios en la HomePage
  const displayedSchedules = schedules.slice(0, 6);

  return (
    <section id="horarios" className="py-8">
      <SectionHeader title="Horarios por Semestre" actionText="Ver todos" actionPath="/horarios" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {displayedSchedules.map((item) => (
          <div key={item.id} className="group cursor-pointer bg-gray-850/50 border border-gray-800 hover:border-gray-600 rounded-xl p-4 flex items-center gap-4 transition-all">
            <div className="bg-[#0ea5e9] p-3 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm group-hover:text-[#0ea5e9] transition-colors">{item.semester}</h4>
              <p className="text-gray-400 text-xs">{item.title}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};