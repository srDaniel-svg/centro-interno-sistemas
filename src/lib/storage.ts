import { supabase } from './supabase'; // Importa la instancia de Supabase.
import { v4 as uuidv4 } from 'uuid'; // Importa uuid para generar nombres de archivo únicos.

// Función para subir un archivo de imagen a un bucket específico de Supabase Storage.
// Recibe el archivo de imagen y el nombre del bucket como argumentos.
export const uploadImage = async (file: File, bucketName: string): Promise<string | null> => {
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
    console.error('Error uploading image:', error.message);
    return null;
  }
};

// Función para eliminar un archivo de un bucket de Supabase Storage.
// Recibe la URL pública del archivo y el nombre del bucket.
export const deleteImage = async (publicUrl: string, bucketName: string): Promise<boolean> => {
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
    console.error('Error deleting image:', error.message);
    return false;
  }
};