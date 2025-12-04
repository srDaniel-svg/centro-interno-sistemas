import React from 'react';
import { Laptop } from 'lucide-react';
import { NavLink } from '../types';

const links: NavLink[] = [
  { label: 'Inicio', href: '#' },
  { label: 'Grupos WhatsApp', href: '#whatsapp' },
  { label: 'Reuniones', href: '#reuniones' },
  { label: 'Horarios', href: '#horarios' },
  { label: 'Presidentes', href: '#presidentes' },
  { label: 'Sociedad Científica', href: '#sociedad' },
];

export const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md border-b border-gray-800 py-4">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#0ea5e9] p-2 rounded-lg">
            <Laptop className="text-white" size={24} />
          </div>
          <div className="leading-tight">
            <h1 className="text-xl font-bold text-white tracking-wide">Centro Interno</h1>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Ing en Sistemas</p>
          </div>
        </div>

        <ul className="hidden lg:flex items-center gap-6">
          {links.map((link) => (
            <li key={link.label}>
              <a 
                href={link.href} 
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon Placeholder */}
        <button className="lg:hidden text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </nav>
  );
};