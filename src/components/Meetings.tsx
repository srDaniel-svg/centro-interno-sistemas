import React from 'react';
import { Clock, MapPin, CalendarDays } from 'lucide-react'; // Importa iconos para hora, ubicación y calendario.
import { SectionHeader } from './SectionHeader'; // Importa el componente de encabezado de sección.
import { Meeting } from '../types'; // Importa la interfaz Meeting.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// El componente Meetings muestra una lista de las próximas reuniones.
// Obtiene los datos de la tabla 'meetings' en Supabase.
export const Meetings: React.FC = () => {
  // Usa el hook useSupabaseData para obtener las reuniones.
  // 'meetings' es el nombre de la tabla en Supabase.
  const { data: meetings, loading, error } = useSupabaseData<Meeting>('meetings');

  // Muestra un mensaje de carga mientras se obtienen los datos.
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando reuniones...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay reuniones disponibles después de la carga.
  if (!meetings || meetings.length === 0) return <div className="text-center py-8 text-gray-400">No hay reuniones próximas.</div>;

  // Mostrar solo las primeras 2 reuniones en la HomePage para una vista concisa.
  const displayedMeetings = meetings.slice(0, 2);

  return (
    // Sección principal para las reuniones.
    <section id="reuniones" className="py-8">
      {/* Encabezado de la sección con un título y un botón para ver todas las reuniones. */}
      <SectionHeader title="Próximas Reuniones" actionText="Ver todas" actionPath="/reuniones" />
      {/* Contenedor para las tarjetas de reunión con espacio vertical entre ellas. */}
      <div className="space-y-4">
        {/* Mapea las reuniones a mostrar para renderizar una tarjeta por cada una. */}
        {displayedMeetings.map((meeting) => (
          <div key={meeting.id} className="bg-gray-850/50 border border-gray-800 rounded-xl p-6 hover:bg-gray-800 transition-colors">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-white mb-2">{meeting.title}</h3> {/* Título de la reunión. */}
                <p className="text-gray-400 mb-4">{meeting.description}</p> {/* Descripción de la reunión. */}
                {/* Información detallada de la reunión (hora y ubicación). */}
                <div className="flex flex-wrap gap-6 text-sm text-gray-300">
                  <div className="flex items-center gap-2">
                    <Clock size={18} className="text-gray-400" /> {/* Icono de reloj. */}
                    <span>{meeting.time}</span> {/* Hora de la reunión. */}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={18} className="text-gray-400" /> {/* Icono de ubicación. */}
                    <span>{meeting.location}</span> {/* Ubicación de la reunión. */}
                  </div>
                </div>
              </div>
              
              {/* Fecha de la reunión, mostrada como una etiqueta. */}
              <div className="flex items-center gap-2 bg-gray-200 text-gray-900 px-4 py-2 rounded-full self-start font-medium text-sm">
                <CalendarDays size={18} /> {/* Icono de calendario. */}
                <span>{meeting.date}</span> {/* Fecha de la reunión. */}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};