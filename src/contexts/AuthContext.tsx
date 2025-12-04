"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

// Define la forma de los datos que el contexto de autenticación proporcionará.
interface AuthContextType {
  user: User | null; // El objeto de usuario de Supabase, o null si no hay usuario logueado.
  loading: boolean; // Indica si la sesión del usuario se está cargando.
  signOut: () => Promise<void>; // Función para cerrar la sesión del usuario.
}

// Crea el contexto de autenticación con valores iniciales.
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Define las propiedades para el componente AuthProvider.
interface AuthProviderProps {
  children: ReactNode; // Los componentes hijos que tendrán acceso al contexto.
}

// AuthProvider es un componente que envuelve a otros componentes y les proporciona el contexto de autenticación.
export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null); // Estado para almacenar el usuario actual.
  const [loading, setLoading] = useState(true); // Estado para indicar si la carga inicial de la sesión está en curso.

  useEffect(() => {
    // Función asíncrona para obtener la sesión del usuario al cargar el componente.
    const getSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (error) {
        console.error('Error fetching session:', error.message);
      } else {
        setUser(session?.user || null); // Establece el usuario si hay una sesión, de lo contrario null.
      }
      setLoading(false); // Finaliza la carga.
    };

    getSession();

    // Suscribe a los cambios de estado de autenticación de Supabase.
    // Esto permite que la aplicación reaccione en tiempo real a inicios/cierres de sesión.
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null); // Actualiza el usuario cuando cambia el estado de autenticación.
      setLoading(false); // Asegura que el estado de carga se desactive.
    });

    // Limpia el listener de autenticación cuando el componente se desmonta.
    return () => {
      // La corrección está aquí: accedemos a .subscription antes de llamar a .unsubscribe()
      authListener.subscription.unsubscribe();
    };
  }, []); // Se ejecuta solo una vez al montar el componente.

  // Función para cerrar la sesión del usuario.
  const signOut = async () => {
    setLoading(true); // Activa el estado de carga mientras se cierra la sesión.
    const { error } = await supabase.auth.signOut();
    if (error) {
      console.error('Error signing out:', error.message);
    } else {
      setUser(null); // Limpia el usuario después de cerrar sesión.
    }
    setLoading(false); // Desactiva el estado de carga.
  };

  // El valor que se proporcionará a los componentes hijos a través del contexto.
  const value = { user, loading, signOut };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook personalizado para consumir el contexto de autenticación.
// Facilita el acceso a 'user', 'loading' y 'signOut' desde cualquier componente.
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};