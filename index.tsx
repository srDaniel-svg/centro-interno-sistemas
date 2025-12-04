import React from 'react';
import ReactDOM from 'react-dom/client'; // Importa el cliente de ReactDOM para renderizar la aplicación.
import App from './App'; // Importa el componente principal de la aplicación.
import { ToastProvider } from './src/components/ToastProvider'; // Importa el componente ToastProvider para las notificaciones.
import { AuthProvider } from './src/contexts/AuthContext'; // Importa el AuthProvider.
import './index.css'; // Importa los estilos CSS globales (si existen, aunque Tailwind se usa principalmente).

// Busca el elemento HTML con el ID 'root' donde se montará la aplicación React.
const rootElement = document.getElementById('root');
// Si no se encuentra el elemento 'root', lanza un error.
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Crea una raíz de React para renderizar la aplicación.
const root = ReactDOM.createRoot(rootElement);
// Renderiza la aplicación dentro del modo estricto de React.
root.render(
  <React.StrictMode>
    {/* ToastProvider se coloca aquí para que las notificaciones estén disponibles globalmente. */}
    <ToastProvider /> 
    {/* AuthProvider envuelve a App para que todos los componentes tengan acceso a la sesión del usuario. */}
    <AuthProvider>
      {/* El componente principal de la aplicación. */}
      <App />
    </AuthProvider>
  </React.StrictMode>
);