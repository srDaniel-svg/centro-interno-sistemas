import { createClient } from '@supabase/supabase-js'; // Importa la función para crear un cliente Supabase.
import { v4 as uuidv4 } from 'uuid'; // Importa uuidv4 para generar nombres de archivo únicos.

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

// Función para subir un archivo a un bucket específico de Supabase Storage.
// Recibe el archivo y el nombre del bucket como argumentos.
export const uploadFile = async (file: File, bucketName: string): Promise<string | null> => {
  if (!file) {
    console.error('No file provided for upload.');
    return null;
  }

  // Genera un nombre de archivo único usando UUID y la extensión original del archivo.
  const fileExtension = file.name.split('.').pop();
  const fileName = `${uuidv4()}.${fileExtension}`;
  const filePath = `${fileName}`; // La ruta dentro del bucket.

  try {
    // Sube el archivo al bucket de Supabase Storage.
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file, {
        cacheControl: '3600', // Control de caché para el archivo.
        upsert: false, // No sobrescribir si el archivo ya existe (se usa UUID para evitar esto).
      });

    if (error) {
      throw error; // Lanza el error si la subida falla.
    }

    // Obtiene la URL pública del archivo subido.
    const { data: publicUrlData } = supabase.storage
      .from(bucketName)
      .getPublicUrl(filePath);

    if (publicUrlData) {
      return publicUrlData.publicUrl; // Devuelve la URL pública.
    } else {
      console.error('Failed to get public URL for uploaded file.');
      return null;
    }
  } catch (error: any) {
    console.error('Error uploading file:', error.message);
    return null;
  }
};

// Función para eliminar un archivo de un bucket de Supabase Storage.
// Recibe la URL pública del archivo y el nombre del bucket.
export const deleteFile = async (publicUrl: string, bucketName: string): Promise<boolean> => {
  if (!publicUrl) {
    console.warn('No public URL provided for deletion.');
    return false;
  }

  // Extrae el nombre del archivo de la URL pública.
  const fileName = publicUrl.split('/').pop();
  if (!fileName) {
    console.error('Could not extract file name from public URL:', publicUrl);
    return false;
  }

  try {
    // Elimina el archivo del bucket.
    const { error } = await supabase.storage
      .from(bucketName)
      .remove([fileName]);

    if (error) {
      throw error; // Lanza el error si la eliminación falla.
    }
    return true; // Devuelve true si la eliminación es exitosa.
  } catch (error: any) {
    console.error('Error deleting file:', error.message);
    return false;
  }
};