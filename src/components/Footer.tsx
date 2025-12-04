import React from 'react';
import { Laptop, Facebook, Instagram, Twitter } from 'lucide-react'; // Importa iconos de redes sociales y laptop.
import { NavLink as RouterLink } from 'react-router-dom'; // Importa RouterLink para enlaces internos.

// El componente Footer es el pie de página de la aplicación.
// Contiene información de la marca, enlaces rápidos, recursos y enlaces a redes sociales.
export const Footer: React.FC = () => {
  return (
    // Contenedor principal del pie de página.
    // bg-[#0B0F19]: Color de fondo oscuro.
    // border-t border-gray-800: Borde superior.
    // pt-16 pb-8: Padding vertical.
    <footer className="bg-[#0B0F19] border-t border-gray-800 pt-16 pb-8">
      {/* Contenedor interno para alinear el contenido del pie de página. */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Grid para organizar las columnas del pie de página. */}
        {/* grid-cols-1 md:grid-cols-4: Una columna en móvil, cuatro en pantallas medianas y grandes. */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Columna de la marca y descripción. */}
          <div className="col-span-1 md:col-span-2">
            {/* Logo y título de la marca. */}
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gray-700 p-2 rounded-lg"> {/* Color de fondo del logo cambiado a gris */}
                <Laptop className="text-white" size={20} /> {/* Icono de laptop. */}
              </div>
              <div className="leading-tight">
                <h2 className="text-lg font-bold text-white tracking-wide">Centro Interno</h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Ing en Sistemas</p>
              </div>
            </div>
            {/* Descripción de la plataforma. */}
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Plataforma interna para estudiantes de Ingeniería en Sistemas de UAGRM. Centralizando comunicación, recursos y organización estudiantil.
            </p>
          </div>

          {/* Columna de enlaces rápidos. */}
          <div>
            <h3 className="font-semibold text-white mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              {/* RouterLink se usa para la navegación interna sin recargar la página. */}
              <li><RouterLink to="/" className="hover:text-white transition-colors">Inicio</RouterLink></li>
              <li><RouterLink to="/whatsapp" className="hover:text-white transition-colors">Grupos WhatsApp</RouterLink></li>
              <li><RouterLink to="/reuniones" className="hover:text-white transition-colors">Reuniones</RouterLink></li>
              <li><RouterLink to="/horarios" className="hover:text-white transition-colors">Horarios</RouterLink></li>
            </ul>
          </div>

          {/* Columna de recursos. */}
          <div>
            <h3 className="font-semibold text-white mb-4">Recursos</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><RouterLink to="/presidentes" className="hover:text-white transition-colors">Presidentes</RouterLink></li>
              <li><RouterLink to="/sociedad" className="hover:text-white transition-colors">Sociedad Científica</RouterLink></li>
              {/* Enlace externo a la UAGRM. target="_blank" y rel="noopener noreferrer" por seguridad. */}
              <li><a href="https://www.uagrm.edu.bo/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">UAGRM</a></li>
            </ul>
          </div>
        </div>

        {/* Barra inferior del pie de página (copyright y redes sociales). */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Texto de copyright. */}
          <p className="text-xs text-gray-500">
            © 2025 Centro Inter Ing en Sistemas - UAGRM. Todos los derechos reservados.
          </p>
          {/* Iconos de redes sociales. */}
          <div className="flex gap-6 text-gray-500">
             {/* Enlaces a redes sociales (actualmente con '#' como placeholder). */}
             <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
             <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
             <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};