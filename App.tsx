import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './src/components/Layout'; // Ruta corregida
import { HomePage } from './src/pages/HomePage'; // Ruta corregida
import { AllWhatsAppGroupsPage } from './src/pages/AllWhatsAppGroupsPage'; // Ruta corregida
import { AllMeetingsPage } from './src/pages/AllMeetingsPage'; // Ruta corregida
import { AllSchedulesPage } from './src/pages/AllSchedulesPage'; // Ruta corregida
import { AllRepresentativesPage } from './src/pages/AllRepresentativesPage'; // Ruta corregida
import { AllScientificSocietyPage } from './src/pages/AllScientificSocietyPage'; // Ruta corregida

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
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;