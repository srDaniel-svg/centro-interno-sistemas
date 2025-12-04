"use client"; // Directiva para indicar que este es un componente de cliente.

import React, { useState } from 'react'; // Importa React y el hook useState para manejar el estado.
import { useNavigate, Link } from 'react-router-dom'; // Importa useNavigate para la navegación y Link para enlaces internos.
import { supabase } from '../lib/supabase'; // Importa la instancia de Supabase para interactuar con la autenticación.
import toast from 'react-hot-toast'; // Importa toast para mostrar notificaciones al usuario.

// El componente RegisterPage permite a los usuarios crear una nueva cuenta.
export const RegisterPage: React.FC = () => {
  // Estados para almacenar el correo electrónico y la contraseña ingresados por el usuario.
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  // Estado para controlar si la operación de registro está en curso (para deshabilitar el botón).
  const [loading, setLoading] = useState(false);
  // Hook para la navegación programática.
  const navigate = useNavigate();

  // Función que maneja el envío del formulario de registro.
  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault(); // Evita que la página se recargue al enviar el formulario.
    setLoading(true); // Activa el estado de carga.
    try {
      // Intenta registrar al usuario con Supabase.
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        // Si hay un error de Supabase, muestra una notificación de error.
        toast.error(error.message);
      } else if (data.user) {
        // Si el registro es exitoso y se crea un usuario, muestra un mensaje de éxito.
        toast.success('¡Registro exitoso! Por favor, revisa tu correo para verificar tu cuenta.');
        // Redirige al usuario a la página de inicio de sesión.
        navigate('/login'); 
      }
    } catch (error: any) {
      // Captura cualquier otro error y muestra una notificación.
      toast.error(error.message);
    } finally {
      // Desactiva el estado de carga, independientemente del resultado.
      setLoading(false);
    }
  };

  return (
    // Contenedor principal de la página de registro, centrado vertical y horizontalmente.
    <div className="flex items-center justify-center min-h-[calc(100vh-160px)] py-12">
      {/* Tarjeta del formulario de registro con estilos de fondo, borde y sombra. */}
      <div className="bg-gray-850/50 border border-gray-800 rounded-xl p-8 w-full max-w-md shadow-lg">
        {/* Título del formulario. */}
        <h2 className="text-3xl font-bold text-white mb-6 text-center">Registrarse</h2>
        {/* Formulario de registro. */}
        <form onSubmit={handleRegister} className="space-y-6">
          {/* Campo de correo electrónico. */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
              Correo Electrónico
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)} // Actualiza el estado del email al escribir.
              required // Campo obligatorio.
              className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]"
              placeholder="tu@ejemplo.com"
            />
          </div>
          {/* Campo de contraseña. */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)} // Actualiza el estado de la contraseña al escribir.
              required // Campo obligatorio.
              className="w-full px-4 py-2 rounded-md bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#0ea5e9]"
              placeholder="••••••••"
            />
          </div>
          {/* Botón de registro. */}
          <button
            type="submit"
            disabled={loading} // Deshabilita el botón si está cargando.
            className="w-full bg-[#0ea5e9] text-white font-medium px-4 py-2 rounded-md hover:bg-sky-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Registrando...' : 'Registrarse'} {/* Cambia el texto del botón según el estado de carga. */}
          </button>
        </form>
        {/* Enlace para usuarios que ya tienen una cuenta. */}
        <p className="mt-6 text-center text-sm text-gray-400">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="text-[#0ea5e9] hover:underline">
            Inicia Sesión
          </Link>
        </p>
      </div>
    </div>
  );
};