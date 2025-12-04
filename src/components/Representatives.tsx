import React from 'react';
import { SectionHeader } from './SectionHeader'; // Importa el componente de encabezado de sección.
import { Person } from '../types'; // Importa la interfaz Person.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.

// Componente auxiliar para mostrar la tarjeta de una persona (representante o miembro).
const PersonCard: React.FC<{ person: Person }> = ({ person }) => (
  <div className="bg-gray-850/50 border border-gray-800 rounded-lg p-4 flex items-center gap-4">
    <img src={person.image} alt={person.name} className="w-12 h-12 rounded-full object-cover" /> {/* Imagen de perfil. */}
    <div>
      <h4 className="font-semibold text-white">{person.name}</h4> {/* Nombre de la persona. */}
      <p className="text-gray-400 text-sm">{person.role}</p> {/* Rol de la persona. */}
    </div>
  </div>
);

// El componente Representatives muestra una lista de presidentes de semestre y miembros del centro interno.
// Obtiene los datos de la tabla 'representatives' en Supabase.
export const Representatives: React.FC = () => {
  // Usa el hook useSupabaseData para obtener todos los representantes.
  // 'representatives' es el nombre de la tabla en Supabase.
  const { data: allRepresentatives, loading, error } = useSupabaseData<Person>('representatives');

  // Muestra un mensaje de carga mientras se obtienen los datos.
  if (loading) return <div className="text-center py-8 text-gray-400">Cargando representantes...</div>;
  // Muestra un mensaje de error si falla la carga de datos.
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  // Muestra un mensaje si no hay representantes disponibles después de la carga.
  if (!allRepresentatives || allRepresentatives.length === 0) return <div className="text-center py-8 text-gray-400">No hay representantes disponibles.</div>;

  // Filtra y selecciona los primeros 4 presidentes para mostrar en la HomePage.
  const presidents = allRepresentatives.filter(p => p.role.includes('Presidente')).slice(0, 4);
  // Filtra y selecciona los primeros 4 miembros (que no son presidentes) para mostrar en la HomePage.
  const members = allRepresentatives.filter(p => !p.role.includes('Presidente')).slice(0, 4);

  return (
    // Sección principal para los representantes.
    <section id="presidentes" className="py-8">
      {/* Descripción introductoria de la sección. */}
      <div className="mb-8">
        <p className="text-gray-400 text-lg">Conoce a los representantes de cada semestre y los miembros activos</p>
      </div>
      
      {/* Grid para organizar las dos columnas de representantes. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Columna de Presidentes de Semestre. */}
        <div>
          {/* Encabezado de la sección para presidentes. */}
          <SectionHeader title="Presidentes de Semestre" actionText="Ver todos" actionPath="/presidentes" />
          {/* Contenedor para las tarjetas de presidentes. */}
          <div className="flex flex-col gap-3">
            {/* Mapea los presidentes para renderizar una PersonCard por cada uno. */}
            {presidents.map(p => <PersonCard key={p.id} person={p} />)}
          </div>
        </div>

        {/* Columna de Miembros del Centro Interno. */}
        <div>
          {/* Encabezado de la sección para miembros. */}
          <SectionHeader title="Miembros del Centro Interno" actionText="Ver lista completa" actionPath="/presidentes" />
          {/* Contenedor para las tarjetas de miembros. */}
          <div className="flex flex-col gap-3">
            {/* Mapea los miembros para renderizar una PersonCard por cada uno. */}
            {members.map(m => <PersonCard key={m.id} person={m} />)}
          </div>
        </div>
      </div>
    </section>
  );
};