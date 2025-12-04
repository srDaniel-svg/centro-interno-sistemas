"use client";

import React, { useState } from 'react';
import { Laptop, Edit, XCircle } from 'lucide-react'; // Importa iconos de laptop, edición y cierre.
import { NavLink as RouterLink } from 'react-router-dom';
import { NavLink } from '../types';
import { AuthButton } from './LoginButton';
import { useAuth } from '../hooks/useAuth'; // Importa el hook useAuth.
import { useAppSettings } from '../hooks/useAppSettings'; // Importa el hook useAppSettings.
import { ImageUpload } from './ImageUpload'; // Importa el componente ImageUpload.

// Define los enlaces que aparecerán en la barra de navegación.
const links: NavLink[] = [
  { label: 'Inicio', href: '/', path: '/' },
  { label: 'Grupos WhatsApp', href: '/whatsapp', path: '/whatsapp' },
  { label: 'Reuniones', href: '/reuniones', path: '/reuniones' },
  { label: 'Horarios', href: '/horarios', path: '/horarios' },
  { label: 'Presidentes', href: '/presidentes', path: '/presidentes' },
  { label: 'Sociedad Científica', href: '/sociedad', path: '/sociedad' },
];

export const Navbar: React.FC = () => {
  const { user } = useAuth(); // Obtiene el usuario logueado.
  const { settings, updateLogoUrl } = useAppSettings(); // Obtiene la configuración de la app y la función para actualizar el logo.
  const [isEditingLogo, setIsEditingLogo] = useState(false); // Estado para controlar si se está editando el logo.

  // URL del logo, usa el de la configuración si existe, de lo contrario un placeholder.
  const logoUrl = settings?.main_logo_url || '/vite.svg'; 

  return (
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md border-b border-gray-800 py-4">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <RouterLink to="/" className="flex items-center gap-3 relative">
          {/* Contenedor del logo/icono */}
          <div className="bg-gray-700 p-2 rounded-lg"> {/* Color de fondo del logo cambiado a gris */}
            {logoUrl === '/vite.svg' ? (
              <Laptop className="text-white" size={24} />
            ) : (
              <img src={logoUrl} alt="Logo" className="w-6 h-6 object-contain" />
            )}
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-bold text-white tracking-wide">Centro Interno</h1>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Ing en Sistemas</p>
          </div>
          {/* Botón de edición del logo, visible solo para usuarios logueados */}
          {user && (
            <button
              onClick={(e) => {
                e.preventDefault(); // Evita la navegación del RouterLink.
                setIsEditingLogo(true);
              }}
              className="absolute -top-2 -right-2 p-1 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors"
              title="Editar logo"
            >
              <Edit size={16} />
            </button>
          )}
        </RouterLink>

        <ul className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <li key={link.label}>
              <RouterLink 
                to={link.path || link.href}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </RouterLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <AuthButton />
          <button className="lg:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Modal o sección para la subida del logo */}
      {isEditingLogo && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-full max-w-md relative">
            <h3 className="text-xl font-bold text-white mb-4">Actualizar Logo del Centro</h3>
            <ImageUpload
              bucketName="logos" // Nombre del bucket para los logos.
              currentImageUrl={settings?.main_logo_url}
              onUploadSuccess={(url) => {
                updateLogoUrl(url);
                setIsEditingLogo(false);
              }}
              onDeleteSuccess={() => {
                updateLogoUrl(null); // Establece la URL a null si se elimina.
                setIsEditingLogo(false);
              }}
              label="Selecciona una nueva imagen para el logo"
            />
            <button
              onClick={() => setIsEditingLogo(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <XCircle size={24} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};