import React from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { Schedule } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';
import { BookOpen } from 'lucide-react';

export const AllSchedulesPage: React.FC = () => {
  const { data: allSchedules, loading, error } = useSupabaseData<Schedule>('schedules');

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los horarios...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!allSchedules || allSchedules.length === 0) return <div className="text-center py-8 text-gray-400">No hay horarios disponibles.</div>;

  return (
    <div className="py-8">
      <SectionHeader title="Todos los Horarios" subtitle="Aquí se muestra una lista completa de todos los horarios por semestre." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {allSchedules.map((item) => (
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
    </div>
  );
};