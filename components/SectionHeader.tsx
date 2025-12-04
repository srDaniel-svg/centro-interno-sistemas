import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  actionText?: string;
  onActionClick?: () => void;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ 
  title, 
  subtitle, 
  actionText = "Ver todos", 
  onActionClick 
}) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between items-end mb-2">
        <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
        {actionText && (
          <button 
            onClick={onActionClick}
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