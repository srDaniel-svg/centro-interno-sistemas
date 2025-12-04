import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export const Layout: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white font-sans selection:bg-[#0ea5e9] selection:text-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 md:px-8 py-12 space-y-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};