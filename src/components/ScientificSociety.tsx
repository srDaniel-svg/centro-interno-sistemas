import React from 'react';
import { SectionHeader } from './SectionHeader'; // Importa el componente de encabezado de sección.
import { Researcher } from '../types'; // Importa la interfaz Researcher.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// El componente ScientificSociety muestra una lista de miembros de la sociedad científica.
// Obtiene los datos de la tabla 'scientific_society_researchers' en Supabase.
export const ScientificSociety: React.FC = () => {
  // Usa el hook useSupabaseData para obtener los investigadores.
  // 'scientific_society_researchers' es el nombre de la tabla en Supabase.
  const { data: researchers, loading, error } = useSupabaseData<Researcher>('scientific_society_researchers');

  // Muestra un mensaje de carga mientras se obtienen los datos.
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando miembros de la sociedad científica...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay miembros disponibles después de la carga.
  if (!researchers || researchers.length === 0) return <div className="text-center py-8 text-gray-400">No hay miembros de la sociedad científica disponibles.</div>;

  // Mostrar solo los primeros 3 investigadores en la HomePage para una vista concisa.
  const displayedResearchers = researchers.slice(0, 3);

  return (
    // Sección principal para la sociedad científica.
    <section id="sociedad" className="py-8">
      {/* Encabezado de la sección con un título, subtítulo y un botón para ver todos los miembros. */}
      <SectionHeader 
        title="Sociedad Científica" 
        subtitle="Estudiantes involucrados en investigación y proyectos académicos avanzados"
        actionText="Ver todos los miembros" 
        actionPath="/sociedad"
      />
      {/* Grid para mostrar los investigadores en un diseño de columnas. */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Mapea los investigadores a mostrar para renderizar una tarjeta por cada uno. */}
        {displayedResearchers.map((person) => (
          <div key={person.id} className="bg-gray-850/30 border border-gray-800 rounded-xl p-6 flex flex-col items-center text-center hover:bg-gray-800 transition-colors">
            {/* Contenedor para la imagen de perfil con un borde. */}
            <div className="mb-4 p-1 rounded-full border-2 border-gray-700">
               <img src={person.image} alt={person.name} className="w-16 h-16 rounded-full object-cover" /> {/* Imagen de perfil. */}
            </div>
            <h3 className="font-bold text-white text-lg">{person.name}</h3> {/* Nombre del investigador. */}
            <p className="text-gray-400 text-sm mb-6">{person.role}</p> {/* Rol del investigador. */}
            {/* Etiqueta con el tema de investigación. */}
            <span className="bg-gray-800 text-gray-300 text-xs px-4 py-2 rounded-full w-full border border-gray-700">
              {person.topic}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};