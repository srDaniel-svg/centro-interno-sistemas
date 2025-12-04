"use client";

import { useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext'; // Importa el contexto de autenticación.

// useAuth es un hook personalizado que permite a cualquier componente acceder fácilmente
// a la información de autenticación (usuario, estado de carga, función de cerrar sesión).
export const useAuth = () => {
  // Usa el hook useContext para obtener el valor del AuthContext.
  const context = useContext(AuthContext);

  // Si el hook se usa fuera de un AuthProvider, lanza un error para indicar un uso incorrecto.
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  // Devuelve el valor del contexto (user, loading, signOut).
  return context;
};