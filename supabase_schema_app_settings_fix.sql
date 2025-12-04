-- Crear la tabla para la configuración de la aplicación si no existe
CREATE TABLE IF NOT EXISTS public.app_settings (
    setting_name text NOT NULL PRIMARY KEY,
    setting_value text
);

-- Insertar una configuración inicial para el logo si no existe
INSERT INTO public.app_settings (setting_name, setting_value)
VALUES ('main_logo_url', NULL)
ON CONFLICT (setting_name) DO NOTHING;

-- Habilitar Row Level Security (RLS) en la tabla app_settings si no está habilitado
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;

-- Crear una política para permitir que todos los usuarios lean la configuración si no existe
DROP POLICY IF EXISTS "Allow public read access to app_settings" ON public.app_settings;
CREATE POLICY "Allow public read access to app_settings"
ON public.app_settings FOR SELECT
USING (true);

-- Crear una política para permitir que los usuarios autenticados actualicen la configuración si no existe
DROP POLICY IF EXISTS "Allow authenticated users to update app_settings" ON public.app_settings;
CREATE POLICY "Allow authenticated users to update app_settings"
ON public.app_settings FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);