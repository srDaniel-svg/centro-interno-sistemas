"use client"; // Directiva para indicar que este es un componente de cliente.

import React from 'react';
import { useNavigate } from 'react-router-dom'; // Hook para navegar programáticamente entre rutas.

// El componente LoginButton es un botón que redirige al usuario a la página de inicio de sesión.
export const LoginButton: React.FC = () => {
  const navigate = useNavigate(); // Inicializa el hook de navegación.

  // Función que se ejecuta cuando se hace clic en el botón.
  const handleLogin = () => {
    // Redirige al usuario a la ruta '/login'.
    navigate('/login');
  };

  return (
    // Botón de inicio de sesión.
    // onClick: Llama a handleLogin cuando se hace clic.
    // Clases de Tailwind CSS para el estilo del botón:
    // bg-[#0ea5e9]: Color de fondo azul.
    // text-white: Color de texto blanco.
    // text-sm font-medium px-4 py-2 rounded-md: Tamaño, peso de fuente, padding y bordes redondeados.
    // hover:bg-sky-600 transition-colors: Efecto al pasar el ratón por encima.
    <button
      onClick={handleLogin}
      className="bg-[#0ea5e9] text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-sky-600 transition-colors"
    >
      Iniciar Sesión
    </button>
  );
};