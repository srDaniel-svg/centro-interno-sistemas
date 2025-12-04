"use client";

import React, { useState } from 'react';
import { SectionHeader } from './SectionHeader';
import { Person } from '../types';
import { useSupabaseData } from '../hooks/useSupabaseData';
import { useAuth } from '../hooks/useAuth'; // Importa el hook useAuth.
import { ImageUpload } from './ImageUpload'; // Importa el componente ImageUpload.
import { Edit, XCircle } from 'lucide-react'; // Importa iconos de edición y cierre.
import { supabase } from '../lib/supabase'; // Importa la instancia de Supabase para actualizar datos.
import toast from 'react-hot-toast'; // Para mostrar notificaciones.

// Componente auxiliar para mostrar la tarjeta de una persona (representante o miembro).
// Ahora acepta una prop `onImageUpdate` para manejar la actualización de la imagen.
const PersonCard: React.FC<{ person: Person; onImageUpdate: (id: string, newUrl: string | null) => void; isEditable: boolean }> = ({ person, onImageUpdate, isEditable }) => {
  const [isEditingImage, setIsEditingImage] = useState(false); // Estado para controlar si se está editando la imagen.

  return (
    <div className="bg-gray-850/50 border border-gray-800 rounded-lg p-4 flex items-center gap-4 relative">
      <div className="relative">
        <img src={person.image} alt={person.name} className="w-12 h-12 rounded-full object-cover" />
        {isEditable && (
          <button
            onClick={() => setIsEditingImage(true)}
            className="absolute -bottom-1 -right-1 p-1 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors"
            title="Editar foto"
          >
            <Edit size={14} />
          </button>
        )}
      </div>
      <div>
        <h4 className="font-semibold text-white">{person.name}</h4>
        <p className="text-gray-400 text-sm">{person.role}</p>
      </div>

      {/* Modal para la subida de imagen */}
      {isEditingImage && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-full max-w-md relative">
            <h3 className="text-xl font-bold text-white mb-4">Actualizar Foto de {person.name}</h3>
            <ImageUpload
              bucketName="avatars" // Nombre del bucket para avatares.
              currentImageUrl={person.image}
              onUploadSuccess={(url) => {
                onImageUpdate(person.id, url);
                setIsEditingImage(false);
              }}
              onDeleteSuccess={() => {
                onImageUpdate(person.id, 'https://picsum.photos/100/100?random=0'); // Placeholder si se elimina.
                setIsEditingImage(false);
              }}
              label="Selecciona una nueva foto de perfil"
            />
            <button
              onClick={() => setIsEditingImage(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <XCircle size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// El componente Representatives muestra una lista de presidentes de semestre y miembros del centro interno.
export const Representatives: React.FC = () => {
  const { user } = useAuth(); // Obtiene el usuario logueado para determinar si es editable.
  const { data: allRepresentatives, loading, error } = useSupabaseData<Person>('representatives'); // Añade refetch.
  const [representativesState, setRepresentativesState] = useState<Person[] | null>(null);

  // Sincroniza los datos de Supabase con el estado local.
  React.useEffect(() => {
    if (allRepresentatives) {
      setRepresentativesState(allRepresentatives);
    }
  }, [allRepresentatives]);

  // Función para actualizar la URL de la imagen de un representante en la base de datos.
  const handleImageUpdate = async (id: string, newUrl: string | null) => {
    const { error } = await supabase
      .from('representatives')
      .update({ image: newUrl })
      .eq('id', id);

    if (error) {
      console.error('Error updating representative image:', error.message);
      toast.error('Error al actualizar la imagen del representante.');
    } else {
      toast.success('Imagen del representante actualizada con éxito!');
      setRepresentativesState(prevState => 
        prevState ? prevState.map(p => (p.id === id ? { ...p, image: newUrl || '' } : p)) : null
      );
    }
  };

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando representantes...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!representativesState || representativesState.length === 0) return <div className="text-center py-8 text-gray-400">No hay representantes disponibles.</div>;

  const presidents = representativesState.filter(p => p.role.includes('Presidente')).slice(0, 4);
  const members = representativesState.filter(p => !p.role.includes('Presidente')).slice(0, 4);

  return (
    <section id="presidentes" className="py-8">
      <div className="mb-8">
        <p className="text-gray-400 text-lg">Conoce a los representantes de cada semestre y los miembros activos</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <SectionHeader title="Presidentes de Semestre" actionText="Ver todos" actionPath="/presidentes" />
          <div className="flex flex-col gap-3">
            {presidents.map(p => (
              <PersonCard 
                key={p.id} 
                person={p} 
                onImageUpdate={handleImageUpdate} 
                isEditable={!!user} // Solo editable si hay un usuario logueado.
              />
            ))}
          </div>
        </div>

        <div>
          <SectionHeader title="Miembros del Centro Interno" actionText="Ver lista completa" actionPath="/presidentes" />
          <div className="flex flex-col gap-3">
            {members.map(m => (
              <PersonCard 
                key={m.id} 
                person={m} 
                onImageUpdate={handleImageUpdate} 
                isEditable={!!user} // Solo editable si hay un usuario logueado.
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};