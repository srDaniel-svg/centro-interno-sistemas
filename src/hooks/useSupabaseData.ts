import { useState, useEffect } from 'react'; // Importa los hooks useState para el estado y useEffect para efectos secundarios.
import { supabase } from '../lib/supabase'; // Importa la instancia de Supabase configurada.

// Define la interfaz para el resultado que devuelve el hook.
// T es un tipo genérico que representa la forma de los datos que se esperan de Supabase.
interface UseSupabaseDataResult<T> {
  data: T[] | null; // Array de datos del tipo T, o null si no hay datos.
  loading: boolean; // Booleano que indica si los datos están cargando.
  error: string | null; // Mensaje de error, o null si no hay error.
}

// useSupabaseData es un hook personalizado para obtener datos de una tabla de Supabase.
// Recibe el nombre de la tabla como argumento.
export function useSupabaseData<T>(tableName: string): UseSupabaseDataResult<T> {
  // Estado para almacenar los datos obtenidos de Supabase.
  const [data, setData] = useState<T[] | null>(null);
  // Estado para indicar si la carga de datos está en progreso.
  const [loading, setLoading] = useState<boolean>(true);
  // Estado para almacenar cualquier mensaje de error durante la carga.
  const [error, setError] = useState<string | null>(null);

  // useEffect se ejecuta cuando el componente se monta y cuando 'tableName' cambia.
  useEffect(() => {
    // Función asíncrona para obtener los datos de Supabase.
    const fetchData = async () => {
      setLoading(true); // Inicia el estado de carga.
      setError(null); // Limpia cualquier error anterior.
      try {
        // Realiza la consulta a la tabla de Supabase.
        // .from(tableName): Especifica la tabla de la que se obtendrán los datos.
        // .select('*'): Selecciona todas las columnas de la tabla.
        const { data: fetchedData, error: supabaseError } = await supabase
          .from(tableName)
          .select('*');

        if (supabaseError) {
          // Si Supabase devuelve un error, lanza una excepción.
          throw new Error(supabaseError.message);
        }
        // Si la consulta es exitosa, actualiza el estado 'data' con los datos obtenidos.
        setData(fetchedData as T[]);
      } catch (err: any) {
        // Si ocurre un error (ya sea de Supabase o de la red), actualiza el estado 'error'.
        setError(err.message || 'Error al cargar los datos.');
        setData(null); // Asegura que los datos sean nulos si hay un error.
      } finally {
        // Finalmente, desactiva el estado de carga.
        setLoading(false);
      }
    };

    fetchData(); // Llama a la función para obtener los datos.
  }, [tableName]); // El efecto se vuelve a ejecutar si 'tableName' cambia.

  // Devuelve los estados 'data', 'loading' y 'error' para que el componente que usa el hook pueda gestionarlos.
  return { data, loading, error };
}