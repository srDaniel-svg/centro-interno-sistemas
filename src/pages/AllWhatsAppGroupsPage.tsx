import React from 'react';
import { WhatsAppGroup } from '../types'; // Importa la interfaz WhatsAppGroup.
import { SectionHeader } from '../components/SectionHeader'; // Importa el componente de encabezado de sección.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// El componente AllWhatsAppGroupsPage muestra una lista completa de todos los grupos de WhatsApp.
// Obtiene los datos de la tabla 'whatsapp_groups' en Supabase.
export const AllWhatsAppGroupsPage: React.FC = () => {
  // Usa el hook useSupabaseData para obtener todos los grupos de WhatsApp.
  const { data: allWhatsAppGroups, loading, error } = useSupabaseData<WhatsAppGroup>('whatsapp_groups');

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
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los grupos de WhatsApp...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay grupos disponibles después de la carga.
  if (!allWhatsAppGroups || allWhatsAppGroups.length === 0) return <div className="text-center py-8 text-gray-400">No hay grupos de WhatsApp disponibles.</div>;

  return (
    // Contenedor principal de la página.
    <div className="py-8">
      {/* Encabezado de la sección con un título y un subtítulo. */}
      <SectionHeader title="Todos los Grupos de WhatsApp" subtitle="Encuentra y únete a los grupos de WhatsApp de tu semestre." />
      {/* Grid para mostrar todos los grupos en un diseño de columnas. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Mapea todos los grupos para renderizar una tarjeta por cada uno. */}
        {allWhatsAppGroups.map((group) => (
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
    </div>
  );
};