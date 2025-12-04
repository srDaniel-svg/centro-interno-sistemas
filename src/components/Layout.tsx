import React from 'react';
import { Outlet } from 'react-router-dom'; // Outlet se usa para renderizar los componentes de las rutas hijas.
import { Navbar } from './Navbar'; // Importa el componente de la barra de navegación.
import { Footer } from './Footer'; // Importa el componente del pie de página.

// El componente Layout define la estructura general de la aplicación.
// Incluye la barra de navegación, el contenido principal (donde se muestran las páginas) y el pie de página.
export const Layout: React.FC = () => {
  return (
    // Contenedor principal de la aplicación.
    // min-h-screen: Asegura que el contenedor ocupe al menos el alto completo de la pantalla.
    // bg-[#0B0F19]: Establece un color de fondo oscuro.
    // text-white: Establece el color del texto a blanco por defecto.
    // font-sans: Usa una fuente sans-serif.
    // selection:bg-gray-500 selection:text-white: Estilo para el texto seleccionado, ahora en gris.
    <div className="min-h-screen bg-[#0B0F19] text-white font-sans selection:bg-gray-500 selection:text-white">
      {/* La barra de navegación se muestra en la parte superior de todas las páginas. */}
      <Navbar />
      
      {/* El elemento <main> contiene el contenido principal de la página. */}
      {/* max-w-7xl mx-auto: Centra el contenido y limita su ancho máximo. */}
      {/* px-4 md:px-8 py-12: Añade espaciado horizontal y vertical. */}
      {/* space-y-20: Añade un espacio vertical entre los elementos hijos directos. */}
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-20">
        {/* Outlet renderiza el componente de la ruta actual. */}
        {/* Por ejemplo, si la ruta es '/', renderizará HomePage aquí. */}
        <Outlet />
      </main>
      
      {/* El pie de página se muestra en la parte inferior de todas las páginas. */}
      <Footer />
    </div>
  );
};