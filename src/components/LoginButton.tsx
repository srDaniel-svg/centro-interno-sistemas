import React from 'react';

export const LoginButton: React.FC = () => {
  const handleLogin = () => {
    console.log('Botón de iniciar sesión clickeado!');
    // Aquí podrías implementar la lógica de inicio de sesión,
    // como abrir un modal o navegar a una página de login.
    alert('Funcionalidad de inicio de sesión pendiente.');
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-[#0ea5e9] text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-sky-600 transition-colors"
    >
      Iniciar Sesión
    </button>
  );
};