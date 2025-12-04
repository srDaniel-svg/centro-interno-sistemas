import React from 'react';
import { BookOpen } from 'lucide-react'; // Importa el icono de libro abierto.
import { SectionHeader } from './SectionHeader'; // Importa el componente de encabezado de sección.
import { Schedule } from '../types'; // Importa la interfaz Schedule.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// El componente Schedules muestra una lista de horarios por semestre.
// Obtiene los datos de la tabla 'schedules' en Supabase.
export const Schedules: React.FC = () => {
  // Usa el hook useSupabaseData para obtener los horarios.
  // 'schedules' es el nombre de la tabla en Supabase.
  const { data: schedules, loading, error } = useSupabaseData<Schedule>('schedules');

  // Muestra un mensaje de carga mientras se obtienen los datos.
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando horarios...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay horarios disponibles después de la carga.
  if (!schedules || schedules.length === 0) return <div className="text-center py-8 text-gray-400">No hay horarios disponibles.</div>;

  // Mostrar solo los primeros 6 horarios en la HomePage para una vista concisa.
  const displayedSchedules = schedules.slice(0, 6);

  return (
    // Sección principal para los horarios.
    <section id="horarios" className="py-8">
      {/* Encabezado de la sección con un título y un botón para ver todos los horarios. */}
      <SectionHeader title="Horarios por Semestre" actionText="Ver todos" actionPath="/horarios" />
      {/* Grid para mostrar los horarios en un diseño de columnas. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Mapea los horarios a mostrar para renderizar una tarjeta por cada uno. */}
        {displayedSchedules.map((item) => (
          <div key={item.id} className="group cursor-pointer bg-gray-850/50 border border-gray-800 hover:border-gray-600 rounded-xl p-4 flex items-center gap-4 transition-all">
            {/* Icono de libro abierto con fondo azul. */}
            <div className="bg-[#0ea5e9] p-3 rounded-lg text-white">
              <BookOpen size={24} />
            </div>
            <div>
              <h4 className="font-semibold text-white text-sm group-hover:text-[#0ea5e9] transition-colors">{item.semester}</h4> {/* Semestre del horario. */}
              <p className="text-gray-400 text-xs">{item.title}</p> {/* Título del horario. */}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};