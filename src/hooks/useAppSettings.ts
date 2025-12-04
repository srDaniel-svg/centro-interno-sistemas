"use client";

import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import toast from 'react-hot-toast';

// Define la interfaz para la configuración de la aplicación.
interface AppSettings {
  main_logo_url: string | null; // URL del logo principal.
  // Puedes añadir más configuraciones aquí en el futuro.
}

// Define la interfaz para el resultado del hook useAppSettings.
interface UseAppSettingsResult {
  settings: AppSettings | null; // Objeto con la configuración de la aplicación.
  loading: boolean; // Indica si la configuración se está cargando.
  updateLogoUrl: (newUrl: string | null) => Promise<void>; // Función para actualizar la URL del logo.
}

// useAppSettings es un hook personalizado para gestionar la configuración global de la aplicación.
export const useAppSettings = (): UseAppSettingsResult => {
  const [settings, setSettings] = useState<AppSettings | null>(null); // Estado para la configuración.
  const [loading, setLoading] = useState(true); // Estado de carga.

  // Función para obtener la configuración de la base de datos.
  const fetchSettings = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('app_settings')
      .select('setting_name, setting_value');

    if (error) {
      console.error('Error fetching app settings:', error.message);
      toast.error('Error al cargar la configuración de la aplicación.');
      setSettings(null);
    } else {
      // Transforma los datos de la tabla en un objeto de configuración.
      const newSettings: AppSettings = { main_logo_url: null };
      data.forEach(row => {
        if (row.setting_name === 'main_logo_url') {
          newSettings.main_logo_url = row.setting_value;
        }
        // Añade más condiciones aquí para otras configuraciones.
      });
      setSettings(newSettings);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSettings(); // Carga la configuración al montar el componente.
  }, []);

  // Función para actualizar la URL del logo en la base de datos.
  const updateLogoUrl = async (newUrl: string | null) => {
    setLoading(true);
    const { error } = await supabase
      .from('app_settings')
      .upsert(
        { setting_name: 'main_logo_url', setting_value: newUrl },
        { onConflict: 'setting_name' } // Si 'main_logo_url' ya existe, actualiza, si no, inserta.
      );

    if (error) {
      console.error('Error updating logo URL:', error.message);
      toast.error('Error al actualizar la URL del logo.');
    } else {
      // Actualiza el estado local después de una actualización exitosa.
      setSettings(prev => ({ ...prev, main_logo_url: newUrl }));
      toast.success('Logo actualizado con éxito!');
    }
    setLoading(false);
  };

  return { settings, loading, updateLogoUrl };
};