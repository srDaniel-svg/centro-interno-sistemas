"use client";

import React, { useState, useEffect } from 'react';
import { SectionHeader } from '../components/SectionHeader'; // Importa el componente de encabezado de sección.
import { Schedule } from '../types'; // Importa la interfaz Schedule.
import { useSupabaseData } from '../hooks/useSupabaseData'; // Importa el hook personalizado para obtener datos de Supabase.
import { BookOpen, Edit, XCircle } from 'lucide-react'; // Importa iconos de libro abierto, edición y cierre.
import { useAuth } from '../hooks/useAuth'; // Importa el hook useAuth.
import { PdfUpload } from '../components/PdfUpload'; // Importa el nuevo componente PdfUpload.
import { supabase } from '../lib/supabase'; // Importa la instancia de Supabase para actualizar datos.
import toast from 'react-hot-toast'; // Para mostrar notificaciones.

// El componente AllSchedulesPage muestra una lista completa de todos los horarios.
// Obtiene los datos de la tabla 'schedules' en Supabase.
export const AllSchedulesPage: React.FC = () => {
  const { user } = useAuth(); // Obtiene el usuario logueado para determinar si es editable.
  const { data: allSchedules, loading, error } = useSupabaseData<Schedule>('schedules');
  const [schedulesState, setSchedulesState] = useState<Schedule[] | null>(null);
  const [isEditingPdf, setIsEditingPdf] = useState(false); // Estado para controlar si se está editando un PDF.
  const [currentEditingSchedule, setCurrentEditingSchedule] = useState<Schedule | null>(null); // Horario que se está editando.

  // Sincroniza los datos de Supabase con el estado local.
  useEffect(() => {
    if (allSchedules) {
      setSchedulesState(allSchedules);
    }
  }, [allSchedules]);

  // Función para manejar el clic en una tarjeta de horario.
  const handleScheduleClick = (schedule: Schedule) => {
    if (schedule.pdf_url) {
      window.open(schedule.pdf_url, '_blank'); // Abre el PDF en una nueva pestaña.
    } else {
      toast('No hay PDF disponible para este horario.', { icon: 'ℹ️' });
    }
  };

  // Función para abrir el modal de edición de PDF.
  const handleEditPdf = (schedule: Schedule) => {
    setCurrentEditingSchedule(schedule);
    setIsEditingPdf(true);
  };

  // Función para actualizar la URL del PDF de un horario en la base de datos y el estado local.
  const handlePdfUpdate = async (newUrl: string | null) => {
    if (!currentEditingSchedule) return;

    const { error } = await supabase
      .from('schedules')
      .update({ pdf_url: newUrl })
      .eq('id', currentEditingSchedule.id);

    if (error) {
      console.error('Error updating schedule PDF:', error.message);
      toast.error('Error al actualizar el PDF del horario.');
    } else {
      toast.success('PDF del horario actualizado con éxito!');
      // Actualiza el estado local para que la UI se refleje inmediatamente.
      setSchedulesState(prevState => 
        prevState ? prevState.map(s => (s.id === currentEditingSchedule.id ? { ...s, pdf_url: newUrl || undefined } : s)) : null
      );
      setIsEditingPdf(false); // Cierra el modal después de la actualización.
      setCurrentEditingSchedule(null);
    }
  };

  if (loading) return <div className="text-center py-8 text-gray-400">Cargando todos los horarios...</div>;
  if (error) return <div className="text-center py-8 text-red-500">Error: {error}</div>;
  if (!schedulesState || schedulesState.length === 0) return <div className="text-center py-8 text-gray-400">No hay horarios disponibles.</div>;

  return (
    // Contenedor principal de la página.
    <div className="py-8">
      {/* Encabezado de la sección con un título y un subtítulo. */}
      <SectionHeader title="Todos los Horarios" subtitle="Aquí se muestra una lista completa de todos los horarios por semestre." />
      {/* Grid para mostrar todos los horarios en un diseño de columnas. */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Mapea todos los horarios para renderizar una tarjeta por cada uno. */}
        {schedulesState.map((item) => (
          <div 
            key={item.id} 
            className="group cursor-pointer bg-gray-850/50 border border-gray-800 hover:border-gray-600 rounded-xl p-4 flex items-center gap-4 transition-all relative"
          >
            {/* Botón de edición del PDF, visible solo para usuarios logueados */}
            {user && (
              <button
                onClick={(e) => {
                  e.stopPropagation(); // Evita que el clic en el botón active el clic de la tarjeta.
                  handleEditPdf(item);
                }}
                className="absolute top-2 right-2 p-1 bg-gray-700 rounded-full text-white hover:bg-gray-600 transition-colors z-10"
                title="Editar PDF del horario"
              >
                <Edit size={16} />
              </button>
            )}
            <div 
              className="flex items-center gap-4 w-full"
              onClick={() => handleScheduleClick(item)} // Añade el manejador de clic aquí
            >
              {/* Icono de libro abierto con fondo gris. */}
              <div className="bg-gray-700 p-3 rounded-lg text-white">
                <BookOpen size={24} />
              </div>
              <div>
                <h4 className="font-semibold text-white text-sm group-hover:text-gray-400 transition-colors">{item.semester}</h4> {/* Semestre del horario. */}
                <p className="text-gray-400 text-xs">{item.title}</p> {/* Título del horario. */}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal para la subida del PDF del horario */}
      {isEditingPdf && currentEditingSchedule && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 w-full max-w-md relative">
            <h3 className="text-xl font-bold text-white mb-4">Actualizar PDF para {currentEditingSchedule.title}</h3>
            <PdfUpload
              bucketName="schedules-pdfs" // Nombre del bucket para los PDFs de horarios.
              currentPdfUrl={currentEditingSchedule.pdf_url}
              onUploadSuccess={(url) => handlePdfUpdate(url)}
              onDeleteSuccess={() => handlePdfUpdate(null)}
              label="Selecciona un nuevo archivo PDF para el horario"
            />
            <button
              onClick={() => {
                setIsEditingPdf(false);
                setCurrentEditingSchedule(null);
              }}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <XCircle size={24} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};