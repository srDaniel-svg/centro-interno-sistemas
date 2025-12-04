import React from 'react';
import { Laptop } from 'lucide-react'; // Importa el icono de laptop de Lucide React.
import { NavLink as RouterLink } from 'react-router-dom'; // Importa NavLink de react-router-dom y lo renombra para evitar conflictos.
import { NavLink } from '../types'; // Importa la interfaz NavLink definida en types.ts.
import { LoginButton } from './LoginButton'; // Importa el componente del botón de inicio de sesión.

// Define los enlaces que aparecerán en la barra de navegación.
// Cada enlace tiene una etiqueta (lo que se muestra) y una ruta (a dónde lleva).
const links: NavLink[] = [
  { label: 'Inicio', href: '/', path: '/' },
  { label: 'Grupos WhatsApp', href: '/whatsapp', path: '/whatsapp' },
  { label: 'Reuniones', href: '/reuniones', path: '/reuniones' },
  { label: 'Horarios', href: '/horarios', path: '/horarios' },
  { label: 'Presidentes', href: '/presidentes', path: '/presidentes' },
  { label: 'Sociedad Científica', href: '/sociedad', path: '/sociedad' },
];

// El componente Navbar es la barra de navegación superior de la aplicación.
// Contiene el logo, los enlaces de navegación y un botón de inicio de sesión.
export const Navbar: React.FC = () => {
  return (
    // Contenedor principal de la barra de navegación.
    // sticky top-0 z-50: Hace que la barra de navegación se quede fija en la parte superior.
    // bg-[#0B0F19]/80 backdrop-blur-md: Fondo oscuro semitransparente con efecto de desenfoque.
    // border-b border-gray-800 py-4: Borde inferior y padding vertical.
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md border-b border-gray-800 py-4">
      {/* Contenedor interno para alinear los elementos de la barra de navegación. */}
      {/* max-w-7xl mx-auto: Centra el contenido y limita su ancho. */}
      {/* px-4 md:px-8: Padding horizontal. */}
      {/* flex items-center justify-between: Alinea los elementos horizontalmente y los separa. */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Sección del logo y título de la aplicación. */}
        {/* RouterLink to="/": Hace que al hacer clic en el logo, se vaya a la página de inicio. */}
        <RouterLink to="/" className="flex items-center gap-3">
          {/* Contenedor del icono de laptop. */}
          <div className="bg-[#0ea5e9] p-2 rounded-lg">
            <Laptop className="text-white" size={24} /> {/* Icono de laptop. */}
          </div>
          {/* Texto del título y subtítulo. */}
          <div className="leading-tight">
            <h1 className="text-xl font-bold text-white tracking-wide">Centro Interno</h1>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Ing en Sistemas</p>
          </div>
        </RouterLink>

        {/* Lista de enlaces de navegación. Se oculta en pantallas pequeñas (lg:hidden). */}
        <ul className="hidden lg:flex items-center gap-6">
          {/* Mapea el array 'links' para crear un RouterLink para cada uno. */}
          {links.map((link) => (
            <li key={link.label}>
              <RouterLink 
                to={link.path || link.href} // Usa 'path' si está definido, de lo contrario 'href'.
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.label} {/* Muestra la etiqueta del enlace. */}
              </RouterLink>
            </li>
          ))}
        </ul>

        {/* Sección de acciones (botón de inicio de sesión y menú móvil). */}
        <div className="flex items-center gap-4">
          <LoginButton /> {/* Muestra el botón de inicio de sesión. */}
          {/* Icono para el menú móvil, visible solo en pantallas pequeñas (lg:hidden). */}
          <button className="lg:hidden text-white">
            {/* Icono de hamburguesa para el menú móvil. */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};