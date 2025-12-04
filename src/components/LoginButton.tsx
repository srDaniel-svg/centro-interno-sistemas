"use client";

import React from 'react';
import { useNavigate } from 'react-router-dom';

export const LoginButton: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate('/login');
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-[#0ea5e9] text-white text-sm font-medium px-4 py-2 rounded-md hover:bg-sky-600 transition-colors"
    >
      Iniciar Sesión
    </button>
  );
};