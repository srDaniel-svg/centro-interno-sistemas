"use client";

import React, { useState, useRef } from 'react';
import { FileText, UploadCloud, XCircle } from 'lucide-react'; // Iconos para la interfaz.
import toast from 'react-hot-toast'; // Para mostrar notificaciones.
import { uploadFile, deleteFile } from '../lib/supabase'; // Funciones de Supabase Storage.

// Define las propiedades que el componente PdfUpload puede recibir.
interface PdfUploadProps {
  bucketName: string; // El nombre del bucket de Supabase Storage donde se guardará el PDF.
  currentPdfUrl?: string | null; // La URL del PDF actual (si existe).
  onUploadSuccess: (url: string) => void; // Función que se llama al subir un PDF con éxito.
  onDeleteSuccess?: () => void; // Función que se llama al eliminar un PDF con éxito.
  label?: string; // Etiqueta opcional para el campo de subida.
  disabled?: boolean; // Deshabilita el componente si es true.
}

// El componente PdfUpload permite a los usuarios subir, previsualizar y eliminar archivos PDF.
export const PdfUpload: React.FC<PdfUploadProps> = ({
  bucketName,
  currentPdfUrl,
  onUploadSuccess,
  onDeleteSuccess,
  label = 'Subir Archivo PDF',
  disabled = false,
}) => {
  const [file, setFile] = useState<File | null>(null); // Estado para el archivo seleccionado.
  const [uploading, setUploading] = useState(false); // Estado para indicar si la subida está en curso.
  const fileInputRef = useRef<HTMLInputElement>(null); // Referencia al input de tipo 'file'.

  // Maneja la selección de un archivo.
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
    } else {
      setFile(null);
      toast.error('Por favor, selecciona un archivo PDF válido.');
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Maneja la subida del archivo.
  const handleUpload = async () => {
    if (!file) {
      toast.error('Por favor, selecciona un archivo PDF para subir.');
      return;
    }
    setUploading(true); // Activa el estado de subida.
    const uploadToastId = toast.loading('Subiendo PDF...'); // Muestra un toast de carga.

    try {
      // Si ya hay un PDF actual, intenta eliminarlo primero.
      if (currentPdfUrl) {
        await deleteFile(currentPdfUrl, bucketName);
      }

      // Sube el nuevo PDF.
      const newPdfUrl = await uploadFile(file, bucketName);
      if (newPdfUrl) {
        onUploadSuccess(newPdfUrl); // Llama a la función de éxito con la nueva URL.
        toast.success('PDF subido con éxito!', { id: uploadToastId });
        setFile(null); // Limpia el archivo seleccionado.
      } else {
        throw new Error('Fallo al obtener la URL del PDF subido.');
      }
    } catch (error: any) {
      toast.error(`Error al subir el PDF: ${error.message}`, { id: uploadToastId });
    } finally {
      setUploading(false); // Desactiva el estado de subida.
      if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Limpia el input de archivo.
      }
    }
  };

  // Maneja la eliminación del PDF actual.
  const handleDelete = async () => {
    if (!currentPdfUrl) return;

    setUploading(true); // Activa el estado de subida (para deshabilitar botones).
    const deleteToastId = toast.loading('Eliminando PDF...');

    try {
      const success = await deleteFile(currentPdfUrl, bucketName);
      if (success) {
        onDeleteSuccess?.(); // Llama a la función de éxito de eliminación.
        toast.success('PDF eliminado con éxito!', { id: deleteToastId });
      } else {
        throw new Error('Fallo al eliminar el PDF.');
      }
    } catch (error: any) {
      toast.error(`Error al eliminar el PDF: ${error.message}`, { id: deleteToastId });
    } finally {
      setUploading(false);
    }
  };

  const displayFileName = file ? file.name : (currentPdfUrl ? currentPdfUrl.split('/').pop() : 'Ningún archivo seleccionado');

  return (
    <div className="space-y-4">
      {label && <label className="block text-sm font-medium text-gray-300">{label}</label>}
      
      {/* Área de previsualización o selector de archivo */}
      <div className="relative w-full h-48 border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center overflow-hidden bg-gray-850/50">
        {currentPdfUrl && !file ? (
          <a 
            href={currentPdfUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex flex-col items-center justify-center text-center text-gray-400 hover:text-white transition-colors p-4"
          >
            <FileText size={48} className="mx-auto mb-2" />
            <p className="text-sm font-medium truncate w-full px-2">{displayFileName}</p>
            <p className="text-xs text-gray-500 mt-1">Haz clic para ver el PDF actual</p>
          </a>
        ) : file ? (
          <div className="flex flex-col items-center justify-center text-center text-gray-400 p-4">
            <FileText size={48} className="mx-auto mb-2" />
            <p className="text-sm font-medium truncate w-full px-2">{displayFileName}</p>
            <p className="text-xs text-gray-500 mt-1">Archivo listo para subir</p>
          </div>
        ) : (
          <div className="text-center text-gray-400">
            <FileText size={48} className="mx-auto mb-2" />
            <p>Selecciona un archivo PDF</p>
          </div>
        )}
        {!disabled && (
          <input
            type="file"
            ref={fileInputRef}
            accept="application/pdf"
            onChange={handleFileChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            disabled={uploading}
          />
        )}
      </div>

      {/* Botones de acción */}
      <div className="flex gap-2">
        {file && !disabled && (
          <button
            onClick={handleUpload}
            disabled={uploading}
            className="flex-1 bg-gray-600 text-white font-medium px-4 py-2 rounded-md hover:bg-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? 'Subiendo...' : <><UploadCloud size={18} /> Subir PDF</>}
          </button>
        )}
        {currentPdfUrl && !file && !disabled && (
          <button
            onClick={handleDelete}
            disabled={uploading}
            className="flex-1 bg-red-600 text-white font-medium px-4 py-2 rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? 'Eliminando...' : <><XCircle size={18} /> Eliminar PDF</>}
          </button>
        )}
      </div>
    </div>
  );
};