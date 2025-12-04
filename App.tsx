import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './src/components/Layout';
import { HomePage } from './src/pages/HomePage';
import { AllWhatsAppGroupsPage } from './src/pages/AllWhatsAppGroupsPage';
import { AllMeetingsPage } from './src/pages/AllMeetingsPage';
import { AllSchedulesPage } from './src/pages/AllSchedulesPage';
import { AllRepresentativesPage } from './src/pages/AllRepresentativesPage';
import { AllScientificSocietyPage } from './src/pages/AllScientificSocietyPage';
import { LoginPage } from './src/pages/LoginPage'; // Importar LoginPage

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="whatsapp" element={<AllWhatsAppGroupsPage />} />
          <Route path="reuniones" element={<AllMeetingsPage />} />
          <Route path="horarios" element={<AllSchedulesPage />} />
          <Route path="presidentes" element={<AllRepresentativesPage />} />
          <Route path="sociedad" element={<AllScientificSocietyPage />} />
          <Route path="login" element={<LoginPage />} /> {/* Nueva ruta para el login */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;