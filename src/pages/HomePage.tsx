import React from 'react';
import { WhatsAppGroups } from '../components/WhatsAppGroups';
import { Meetings } from '../components/Meetings';
import { Schedules } from '../components/Schedules';
import { Representatives } from '../components/Representatives';
import { ScientificSociety } from '../components/ScientificSociety';
import { ImageUpload } from '../components/ImageUpload'; // Importa el componente ImageUpload
import { useAppSettings } from '../hooks/useAppSettings'; // Importa el hook useAppSettings
import { useAuth } from '../hooks/useAuth'; // Importa el hook useAuth
import { Edit } from 'lucide-react'; // Importa el icono de edición

export const HomePage: React.FC = () => {
  const { user } = useAuth(); // Obtiene el usuario logueado
  const { settings, updateLogoUrl } = useAppSettings(); // Obtiene la configuración y la función para actualizar el logo
  const [isEditingMainLogo, setIsEditingMainLogo] = React.useState(false); // Estado para controlar la edición del logo principal

  // URL del logo principal, usa el de la configuración si existe, de lo contrario un placeholder.
  const mainLogoUrl = settings?.main_logo_url;

  return (
    <>
      <section className="text-center py-16 space-y-6 relative">
        {/* Contenedor del logo principal */}
        <div className="mx-auto w-24 h-24 mb-6 shadow-2xl flex items-center justify-center relative">
          {mainLogoUrl ? (
            <img src={mainLogoUrl} alt="Main Logo" className="w-full h-full object-contain rounded-2xl" />
          ) : (
            <div className="w-full h-full bg-gray-800 rounded-2xl opacity-50 flex items-center justify-center">
              {/* Aquí podría ir un SVG o una imagen de logo por defecto si se desea */}
            </div>
          )}
          {/* Botón de edición del logo principal, visible solo para usuarios logueados */}
          {user && (
            <button
              onClick={() => setIsEditingMainLogo(true)}
              className="absolute -top-2 -right-2 p-1 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors"
              title="Editar logo principal"
            >
              <Edit size={16} />
            </button>
          )}
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white font-['Inter']">
          Centro Interno Ing en Sistemas
        </h1>
        <p className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed">
          Plataforma centralizada para estudiantes de Ingeniería en Sistemas de UAGRM. Accede a grupos de WhatsApp, horarios oficiales, anuncios de reuniones y contactos clave de tu semestre.
        </p>
      </section>

      {/* Modal o sección para la subida del logo principal */}
      {isEditingMainLogo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-full max-w-md relative">
            <h3 className="text-xl font-bold text-white mb-4">Actualizar Logo Principal</h3>
            <ImageUpload
              bucketName="logos" // Usamos el mismo bucket 'logos'
              currentImageUrl={mainLogoUrl}
              onUploadSuccess={(url) => {
                updateLogoUrl(url);
                setIsEditingMainLogo(false);
              }}
              onDeleteSuccess={() => {
                updateLogoUrl(null); // Establece la URL a null si se elimina
                setIsEditingMainLogo(false);
              }}
              label="Selecciona una nueva imagen para el logo principal"
            />
            <button
              onClick={() => setIsEditingMainLogo(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <Edit size={24} />
            </button>
          </div>
        </div>
      )}

      <WhatsAppGroups />
      <Meetings />
      <Schedules />
      <Representatives />
      <ScientificSociety />
    </>
  );
};