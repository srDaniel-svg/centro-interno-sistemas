import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // Importa componentes para manejar el enrutamiento.
import { Layout } from './src/components/Layout'; // Importa el componente de diseño principal.
import { HomePage } from './src/pages/HomePage'; // Importa la página de inicio.
import { AllWhatsAppGroupsPage } from './src/pages/AllWhatsAppGroupsPage'; // Importa la página de todos los grupos de WhatsApp.
import { AllMeetingsPage } from './src/pages/AllMeetingsPage'; // Importa la página de todas las reuniones.
import { AllSchedulesPage } from './src/pages/AllSchedulesPage'; // Importa la página de todos los horarios.
import { AllRepresentativesPage } from './src/pages/AllRepresentativesPage'; // Importa la página de todos los representantes.
import { AllScientificSocietyPage } from './src/pages/AllScientificSocietyPage'; // Importa la página de todos los miembros de la sociedad científica.
import { LoginPage } from './src/pages/LoginPage'; // Importa la página de inicio de sesión.
import { RegisterPage } from './src/pages/RegisterPage'; // Importa la página de registro.

// El componente App es el punto de entrada principal para el enrutamiento de la aplicación.
// Define todas las rutas disponibles y cómo se renderizan.
function App() {
  return (
    // BrowserRouter habilita el enrutamiento basado en el historial del navegador.
    <BrowserRouter>
      {/* Routes es un contenedor para todas las definiciones de rutas individuales. */}
      <Routes>
        {/* La ruta principal '/' usa el componente Layout como plantilla. */}
        {/* Todas las rutas anidadas dentro de esta usarán el Navbar y Footer del Layout. */}
        <Route path="/" element={<Layout />}>
          {/* index: Esta es la ruta por defecto cuando la URL es exactamente '/'. */}
          <Route index element={<HomePage />} />
          {/* Rutas para las páginas de "Ver todos" de cada sección. */}
          <Route path="whatsapp" element={<AllWhatsAppGroupsPage />} />
          <Route path="reuniones" element={<AllMeetingsPage />} />
          <Route path="horarios" element={<AllSchedulesPage />} />
          <Route path="presidentes" element={<AllRepresentativesPage />} />
          <Route path="sociedad" element={<AllScientificSocietyPage />} />
          {/* Rutas para las páginas de autenticación. */}
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} /> {/* Nueva ruta para el registro */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;