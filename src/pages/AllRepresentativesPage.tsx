import React from 'react';
import { Person } from '../types'; // Importa la interfaz Person.
import { SectionHeader } from '../components/SectionHeader'; // Importa el componente de encabezado de sección.
import { Phone } from 'lucide-react'; // Importa el icono de teléfono.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// Componente auxiliar para mostrar la tarjeta de un representante con información de contacto.
const RepresentativeCard: React.FC<{ person: Person }> = ({ person }) => (
  <div className="bg-gray-850/50 border border-gray-800 rounded-lg p-5 flex items-center gap-4 hover:bg-gray-800 transition-colors">
    <img src={person.image} alt={person.name} className="w-16 h-16 rounded-full object-cover" /> {/* Imagen de perfil. */}
    <div className="flex-1">
      <h3 className="font-semibold text-white">{person.name}</h3> {/* Nombre del representante. */}
      <p className="text-gray-400 text-sm">{person.role}</p> {/* Rol del representante. */}
      {/* Muestra el número de teléfono si está disponible, con un enlace para llamar. */}
      {person.phone && (
        <a href={`tel:${person.phone}`} className="flex items-center gap-2 text-sm text-[#0ea5e9] hover:underline mt-1">
          <Phone size={16} /> {/* Icono de teléfono. */}
          <span>{person.phone}</span> {/* Número de teléfono. */}
        </a>
      )}
    </div>
  </div>
);

// El componente AllRepresentativesPage muestra una lista completa de todos los presidentes y miembros.
// Obtiene los datos de la tabla 'representatives' en Supabase.
export const AllRepresentativesPage: React.FC = () => {
  // Usa el hook useSupabaseData para obtener todos los representantes.
  const { data: allRepresentatives, loading, error } = useSupabaseData<Person>('representatives');

  // Muestra un mensaje de carga mientras se obtienen los datos.
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los presidentes y miembros...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay representantes disponibles después de la carga.
  if (!allRepresentatives || allRepresentatives.length === 0) return <div className="text-center py-8 text-gray-400">No hay presidentes ni miembros disponibles.</div>;

  return (
    // Contenedor principal de la página.
    <div className="py-8">
      {/* Encabezado de la sección con un título y un subtítulo. */}
      <SectionHeader title="Todos los Presidentes y Miembros" subtitle="Conoce a los líderes de cada semestre y los miembros del centro interno." />
      {/* Grid para mostrar todos los representantes en un diseño de columnas. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Mapea todos los representantes para renderizar una RepresentativeCard por cada uno. */}
        {allRepresentatives.map((person) => (
          <RepresentativeCard key={person.id} person={person} />
        ))}
      </div>
    </div>
  );
};