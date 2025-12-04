"use client"; // Directiva para indicar que este es un componente de cliente.

import React from 'react';
import { useNavigate } from 'react-router-dom'; // Hook para navegar programáticamente entre rutas.
import { useAuth } from '../hooks/useAuth'; // Importa el hook useAuth para acceder al estado de autenticación.
import toast from 'react-hot-toast'; // Importa toast para mostrar notificaciones.

// El componente AuthButton es un botón que redirige al usuario a la página de inicio de sesión
// o cierra la sesión si ya está logueado.
export const AuthButton: React.FC = () => {
  const navigate = useNavigate(); // Inicializa el hook de navegación.
  const { user, signOut, loading } = useAuth(); // Obtiene el usuario, la función de cerrar sesión y el estado de carga del contexto.

  // Función que maneja el clic en el botón.
  const handleAuthAction = async () => {
    if (user) {
      // Si hay un usuario logueado, intenta cerrar la sesión.
      await signOut();
      toast.success('Sesión cerrada correctamente.'); // Muestra un mensaje de éxito.
      navigate('/login'); // Redirige a la página de inicio de sesión después de cerrar sesión.
    } else {
      // Si no hay usuario logueado, redirige a la página de inicio de sesión.
      navigate('/login');
    }
  };

  // Determina el texto del botón y si debe estar deshabilitado.
  const buttonText = user ? 'Cerrar Sesión' : 'Iniciar Sesión';
  const isDisabled = loading; // Deshabilita el botón si el estado de autenticación está cargando.

  return (
    // Botón de inicio/cierre de sesión.
    // onClick: Llama a handleAuthAction cuando se hace clic.
    // Clases de Tailwind CSS para el estilo del botón:
    // bg-gray-600: Color de fondo gris.
    // text-white: Color de texto blanco.
    // text-sm font-medium px-4 py-2 rounded-md: Tamaño, peso de fuente, padding y bordes redondeados.
    // hover:bg-gray-700 transition-colors: Efecto al pasar el ratón por encima.
    // disabled:opacity-50 disabled:cursor-not-allowed: Estilos para el estado deshabilitado.
    <button
      onClick={handleAuthAction}
      disabled={isDisabled}
      className="bg-gray-600 text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {buttonText}
    </button>
  );
};