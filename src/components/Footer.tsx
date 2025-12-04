import React from 'react';
import { Laptop, Facebook, Instagram, Twitter } from 'lucide-react';
import { NavLink as RouterLink } from 'react-router-dom'; // Import RouterLink

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B0F19] border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-[#0ea5e9] p-2 rounded-lg">
                <Laptop className="text-white" size={20} />
              </div>
              <div className="leading-tight">
                <h2 className="text-lg font-bold text-white tracking-wide">Centro Interno</h2>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">Ing en Sistemas</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Plataforma interna para estudiantes de Ingeniería en Sistemas de UAGRM. Centralizando comunicación, recursos y organización estudiantil.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><RouterLink to="/" className="hover:text-white transition-colors">Inicio</RouterLink></li>
              <li><RouterLink to="/whatsapp" className="hover:text-white transition-colors">Grupos WhatsApp</RouterLink></li>
              <li><RouterLink to="/reuniones" className="hover:text-white transition-colors">Reuniones</RouterLink></li>
              <li><RouterLink to="/horarios" className="hover:text-white transition-colors">Horarios</RouterLink></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-white mb-4">Recursos</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><RouterLink to="/presidentes" className="hover:text-white transition-colors">Presidentes</RouterLink></li>
              <li><RouterLink to="/sociedad" className="hover:text-white transition-colors">Sociedad Científica</RouterLink></li>
              <li><a href="https://www.uagrm.edu.bo/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">UAGRM</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2025 Centro Inter Ing en Sistemas - UAGRM. Todos los derechos reservados.
          </p>
          <div className="flex gap-6 text-gray-500">
             <a href="#" className="hover:text-white transition-colors"><Facebook size={18} /></a>
             <a href="#" className="hover:text-white transition-colors"><Instagram size={18} /></a>
             <a href="#" className="hover:text-white transition-colors"><Twitter size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};