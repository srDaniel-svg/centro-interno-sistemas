import { createClient } from '@supabase/supabase-js'; // Importa la función para crear un cliente Supabase.

// Obtiene la URL de Supabase desde las variables de entorno.
// VITE_SUPABASE_URL es una variable de entorno que Vite expone.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// Obtiene la clave anónima (anon key) de Supabase desde las variables de entorno.
// Esta clave se usa para acceder a Supabase desde el lado del cliente.
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verifica si las variables de entorno están definidas.
// Si no lo están, lanza un error para evitar que la aplicación falle en tiempo de ejecución.
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Supabase URL and Anon Key must be provided as environment variables.');
}

// Crea y exporta una instancia del cliente Supabase.
// Esta instancia se usará en toda la aplicación para interactuar con la base de datos y la autenticación de Supabase.
export const supabase = createClient(supabaseUrl, supabaseAnonKey);