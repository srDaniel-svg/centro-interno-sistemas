"use client"; // Directiva para indicar que este es un componente de cliente en Next.js (aunque aquí es React, es una práctica común).

import React from 'react';
import { Toaster } from 'react-hot-toast'; // Importa el componente Toaster de la librería react-hot-toast.

// El componente ToastProvider es un envoltorio que configura el sistema de notificaciones (toasts).
// Debe colocarse en la parte superior de la jerarquía de componentes (por ejemplo, en index.tsx)
// para que las notificaciones estén disponibles en toda la aplicación.
export const ToastProvider: React.FC = () => {
  // El componente Toaster es el que realmente renderiza las notificaciones.
  // No necesita props aquí, ya que las notificaciones se disparan con funciones como toast.success(), toast.error(), etc.
  return <Toaster />;
};