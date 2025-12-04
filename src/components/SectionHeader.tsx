import React from 'react';
import { useNavigate } from 'react-router-dom';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  actionPath?: string; // Nueva prop para la ruta de navegación
  onActionClick?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  actionText = "Ver todos", 
  actionPath,
  onActionClick 
}) => {
  const navigate = useNavigate();

  const handleActionClick = () => {
    if (actionPath) {
      navigate(actionPath);
    } else if (onActionClick) {
      onActionClick();
    } else {
      console.log(`Acción 'Ver todos' para ${title} clickeada.`);
    }
  };

  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
        {actionText && (
          <button 
            onClick={handleActionClick}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            {actionText}
          </button>
        )}
      </div>
      {subtitle && <p className="text-gray-400 text-sm max-w-2xl">{subtitle}</p>}
    </div>
  );
};