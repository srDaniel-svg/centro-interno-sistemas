import React from 'react';
import { useNavigate } from 'react-router-dom'; // Hook para navegar programáticamente entre rutas.

// Define las propiedades (props) que puede recibir el componente SectionHeader.
interface SectionHeaderProps {
  title: string; // Título principal de la sección (obligatorio).
  subtitle?: string; // Subtítulo opcional para dar más contexto.
  actionText?: string; // Texto para el botón de acción, por defecto "Ver todos".
  actionPath?: string; // Ruta a la que navegará el botón de acción (opcional).
  onActionClick?: () => void; // Función a ejecutar cuando se hace clic en el botón de acción (opcional).
}

// El componente SectionHeader proporciona un encabezado consistente para las secciones.
// Incluye un título, un subtítulo opcional y un botón de acción opcional.
export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  actionText = "Ver todos", // Valor por defecto si no se proporciona actionText.
  actionPath, // Ruta para el botón de acción.
  onActionClick // Función para el botón de acción.
}) => {
  const navigate = useNavigate(); // Inicializa el hook de navegación.

  // Función que se ejecuta cuando se hace clic en el botón de acción.
  const handleActionClick = () => {
    if (actionPath) {
      // Si se proporciona una ruta, navega a esa ruta.
      navigate(actionPath);
    } else if (onActionClick) {
      // Si se proporciona una función, la ejecuta.
      onActionClick();
    } else {
      // Si no hay ruta ni función, simplemente imprime un mensaje en la consola.
      console.log(`Acción 'Ver todos' para ${title} clickeada.`);
    }
  };

  return (
    // Contenedor principal del encabezado de la sección.
    <div className="mb-6">
      {/* Contenedor para el título y el botón de acción, alineados a los extremos. */}
      <div className="flex justify-between items-end mb-2">
        {/* Título de la sección. */}
        <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
        {/* El botón de acción solo se muestra si actionText no es nulo o vacío. */}
        {actionText && (
          <button 
            onClick={handleActionClick} // Llama a la función handleActionClick al hacer clic.
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            {actionText}
          </button>
        )}
      </div>
      {/* El subtítulo solo se muestra si se proporciona. */}
      {subtitle && <p className="text-gray-400 text-sm max-w-2xl">{subtitle}</p>}
    </div>
  );
};