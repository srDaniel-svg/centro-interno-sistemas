"use client";

import React, { useState, useEffect } from 'react';
import { Person } from '../types';
import { SectionHeader } from '../components/SectionHeader';
import { Phone, Edit, XCircle } from 'lucide-react'; // Importa iconos de teléfono, edición y cierre.
import { useSupabaseData } from '../hooks/useSupabaseData';
import { useAuth } from '../hooks/useAuth'; // Importa el hook useAuth.
import { ImageUpload } from '../components/ImageUpload'; // Importa el componente ImageUpload.
import { supabase } from '../lib/supabase'; // Importa la instancia de Supabase para actualizar datos.
import toast from 'react-hot-toast'; // Para mostrar notificaciones.

// Componente auxiliar para mostrar la tarjeta de un representante con información de contacto.
// Ahora acepta una prop `onImageUpdate` para manejar la actualización de la imagen.
const RepresentativeCard: React.FC<{ person: Person; onImageUpdate: (id: string, newUrl: string | null) => void; isEditable: boolean }> = ({ person, onImageUpdate, isEditable }) => {
  const [isEditingImage, setIsEditingImage] = useState(false); // Estado para controlar si se está editando la imagen.

  return (
    <div className="bg-gray-850/50 border border-gray-800 rounded-lg p-5 flex items-center gap-4 hover:bg-gray-800 transition-colors relative">
      <div className="relative">
        <img src={person.image} alt={person.name} className="w-16 h-16 rounded-full object-cover" />
        {isEditable && (
          <button
            onClick={() => setIsEditingImage(true)}
            className="absolute -bottom-1 -right-1 p-1 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors"
            title="Editar foto"
          >
            <Edit size={16} />
          </button>
        )}
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-white">{person.name}</h3>
        <p className="text-gray-400 text-sm">{person.role}</p>
        {person.phone && (
          <a href={`tel:${person.phone}`} className="flex items-center gap-2 text-sm text-gray-400 hover:underline mt-1"> {/* Color del enlace de teléfono cambiado a gris */}
            <Phone size={16} />
            <span>{person.phone}</span>
          </a>
        )}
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

// El componente AllRepresentativesPage muestra una lista completa de todos los presidentes y miembros.
export const AllRepresentativesPage: React.FC = () => {
  const { user } = useAuth(); // Obtiene el usuario logueado para determinar si es editable.
  const { data: allRepresentatives, loading, error } = useSupabaseData<Person>('representatives');
  const [representativesState, setRepresentativesState] = useState<Person[] | null>(null);

  // Sincroniza los datos de Supabase con el estado local.
  useEffect(() => {
    if (allRepresentatives) {
      setRepresentativesState(allRepresentatives);
    }
  }, [allRepresentatives]);

  // Función para actualizar la URL de la imagen de un representante en la base de datos y el estado local.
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
      // Actualiza el estado local para que la UI se refleje inmediatamente.
      setRepresentativesState(prevState => 
        prevState ? prevState.map(p => (p.id === id ? { ...p, image: newUrl || '' } : p)) : null
      );
    }
  };

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los presidentes y miembros...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!representativesState || representativesState.length === 0) return <div className="text-center py-8 text-gray-400">No hay presidentes ni miembros disponibles.</div>;

  return (
    <div className="py-8">
      <SectionHeader title="Todos los Presidentes y Miembros" subtitle="Conoce a los líderes de cada semestre y los miembros del centro interno." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {representativesState.map((person) => (
          <RepresentativeCard 
            key={person.id} 
            person={person} 
            onImageUpdate={handleImageUpdate} 
            isEditable={!!user} // Solo editable si hay un usuario logueado.
          />
        ))}
      </div>
    </div>
  );
};