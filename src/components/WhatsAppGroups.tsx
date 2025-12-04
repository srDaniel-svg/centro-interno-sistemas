import React from 'react';
import { SectionHeader } from './SectionHeader'; // Importa el componente de encabezado de sección.
import { WhatsAppGroup } from '../types'; // Importa la interfaz WhatsAppGroup.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// El componente WhatsAppGroups muestra una lista de grupos de WhatsApp por semestre.
// Obtiene los datos de la tabla 'whatsapp_groups' en Supabase.
export const WhatsAppGroups: React.FC = () => {
  // Usa el hook useSupabaseData para obtener los grupos de WhatsApp.
  // 'whatsapp_groups' es el nombre de la tabla en Supabase.
  const { data: groups, loading, error } = useSupabaseData<WhatsAppGroup>('whatsapp_groups');

  // Función para manejar el clic en el botón "Unirse" de un grupo.
  const handleJoinGroup = (group: WhatsAppGroup) => {
    if (group.link) {
      // Si el grupo tiene un enlace, lo abre en una nueva pestaña.
      window.open(group.link, '_blank');
    } else {
      // Si no hay enlace, muestra una advertencia en la consola.
      console.warn('No link available for this WhatsApp group.');
    }
  };

  // Muestra un mensaje de carga mientras se obtienen los datos.
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando grupos de WhatsApp...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay grupos disponibles después de la carga.
  if (!groups || groups.length === 0) return <div className="text-center py-8 text-gray-400">No hay grupos de WhatsApp disponibles.</div>;

  // Mostrar solo los primeros 4 grupos en la HomePage para una vista concisa.
  const displayedGroups = groups.slice(0, 4);

  return (
    // Sección principal para los grupos de WhatsApp.
    <section id="whatsapp" className="py-8">
      {/* Encabezado de la sección con un título y un botón para ver todos los grupos. */}
      <SectionHeader title="Grupos de WhatsApp por Semestre" actionText="Ver todos" actionPath="/whatsapp" />
      {/* Grid para mostrar los grupos en un diseño de columnas. */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mapea los grupos a mostrar para renderizar una tarjeta por cada uno. */}
        {displayedGroups.map((group) => (
          <div key={group.id} className="bg-gray-850/50 hover:bg-gray-800 transition-colors border border-gray-800 rounded-lg p-5 flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-white mb-1">{group.semester}</h3> {/* Semestre del grupo. */}
              <p className="text-gray-400 text-sm">{group.description}</p> {/* Descripción del grupo. */}
            </div>
            {/* Botón para unirse al grupo de WhatsApp. */}
            <button 
              onClick={() => handleJoinGroup(group)} // Llama a handleJoinGroup al hacer clic.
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