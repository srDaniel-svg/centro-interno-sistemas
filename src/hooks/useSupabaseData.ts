import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

interface UseSupabaseDataResult<T> {
  data: T[] | null;
  loading: boolean;
  error: string | null;
}

export function useSupabaseData<T>(tableName: string): UseSupabaseDataResult<T> {
  const [data, setData] = useState<T[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const { data: fetchedData, error: supabaseError } = await supabase
          .from(tableName)
          .select('*');

        if (supabaseError) {
          throw new Error(supabaseError.message);
        }
        setData(fetchedData as T[]);
      } catch (err: any) {
        setError(err.message || 'Error al cargar los datos.');
        setData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [tableName]);

  return { data, loading, error };
}