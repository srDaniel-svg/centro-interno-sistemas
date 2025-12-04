import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AllWhatsAppGroupsPage } from './pages/AllWhatsAppGroupsPage';
import { AllMeetingsPage } from './pages/AllMeetingsPage';
import { AllSchedulesPage } from './pages/AllSchedulesPage';
import { AllRepresentativesPage } from './pages/AllRepresentativesPage';
import { AllScientificSocietyPage } from './pages/AllScientificSocietyPage';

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