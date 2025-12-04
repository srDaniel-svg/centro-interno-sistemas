"use client";

import React, { useState, useRef } from 'react';
import { Image as ImageIcon, UploadCloud, XCircle } from 'lucide-react'; // Iconos para la interfaz.
import toast from 'react-hot-toast'; // Para mostrar notificaciones.
import { uploadImage, deleteImage } from '../lib/storage'; // Funciones de Supabase Storage.

// Define las propiedades que el componente ImageUpload puede recibir.
interface ImageUploadProps {
  bucketName: string; // El nombre del bucket de Supabase Storage donde se guardará la imagen.
  currentImageUrl?: string | null; // La URL de la imagen actual (si existe).
  onUploadSuccess: (url: string) => void; // Función que se llama al subir una imagen con éxito.
  onDeleteSuccess?: () => void; // Función que se llama al eliminar una imagen con éxito.
  label?: string; // Etiqueta opcional para el campo de subida.
  disabled?: boolean; // Deshabilita el componente si es true.
}

// El componente ImageUpload permite a los usuarios subir, previsualizar y eliminar imágenes.
export const ImageUpload: React.FC<ImageUploadProps> = ({
  bucketName,
  currentImageUrl,
  onUploadSuccess,
  onDeleteSuccess,
  label = 'Subir Imagen',
  disabled = false,
}) => {
  const [file, setFile] = useState<File | null>(null); // Estado para el archivo seleccionado.
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null); // Estado para la URL de previsualización.
  const [uploading, setUploading] = useState(false); // Estado para indicar si la subida está en curso.
  const fileInputRef = useRef<HTMLInputElement>(null); // Referencia al input de tipo 'file'.

  // Maneja la selección de un archivo.
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile)); // Crea una URL de objeto para la previsualización.
    }
  };

  // Maneja la subida del archivo.
  const handleUpload = async () => {
    if (!file) {
      toast.error('Por favor, selecciona un archivo para subir.');
      return;
    }
    setUploading(true); // Activa el estado de subida.
    const uploadToastId = toast.loading('Subiendo imagen...'); // Muestra un toast de carga.

    try {
      // Si ya hay una imagen actual, intenta eliminarla primero.
      if (currentImageUrl) {
        await deleteImage(currentImageUrl, bucketName);
      }

      // Sube la nueva imagen.
      const newImageUrl = await uploadImage(file, bucketName);
      if (newImageUrl) {
        onUploadSuccess(newImageUrl); // Llama a la función de éxito con la nueva URL.
        toast.success('Imagen subida con éxito!', { id: uploadToastId });
        setFile(null); // Limpia el archivo seleccionado.
      } else {
        throw new Error('Fallo al obtener la URL de la imagen subida.');
      }
    } catch (error: any) {
      toast.error(`Error al subir la imagen: ${error.message}`, { id: uploadToastId });
      setPreviewUrl(currentImageUrl || null); // Restaura la previsualización si falla la subida.
    } finally {
      setUploading(false); // Desactiva el estado de subida.
      if (fileInputRef.current) {
        fileInputRef.current.value = ''; // Limpia el input de archivo.
      }
    }
  };

  // Maneja la eliminación de la imagen actual.
  const handleDelete = async () => {
    if (!currentImageUrl) return;

    setUploading(true); // Activa el estado de subida (para deshabilitar botones).
    const deleteToastId = toast.loading('Eliminando imagen...');

    try {
      const success = await deleteImage(currentImageUrl, bucketName);
      if (success) {
        onDeleteSuccess?.(); // Llama a la función de éxito de eliminación.
        setPreviewUrl(null); // Limpia la previsualización.
        toast.success('Imagen eliminada con éxito!', { id: deleteToastId });
      } else {
        throw new Error('Fallo al eliminar la imagen.');
      }
    } catch (error: any) {
      toast.error(`Error al eliminar la imagen: ${error.message}`, { id: deleteToastId });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-4">
      {label && <label className="block text-sm font-medium text-gray-300">{label}</label>}
      
      {/* Área de previsualización o selector de archivo */}
      <div className="relative w-full h-48 border-2 border-dashed border-gray-700 rounded-lg flex items-center justify-center overflow-hidden bg-gray-850/50">
        {previewUrl ? (
          <>
            <img src={previewUrl} alt="Preview" className="object-cover w-full h-full" />
            {!disabled && (
              <button
                onClick={() => {
                  setPreviewUrl(null);
                  setFile(null);
                  if (fileInputRef.current) {
                    fileInputRef.current.value = '';
                  }
                }}
                className="absolute top-2 right-2 p-1 bg-black bg-opacity-50 rounded-full text-white hover:bg-opacity-75 transition-colors"
                title="Quitar selección"
                disabled={uploading}
              >
                <XCircle size={20} />
              </button>
            )}
          </>
        ) : (
          <div className="text-center text-gray-400">
            <ImageIcon size={48} className="mx-auto mb-2" />
            <p>Selecciona una imagen</p>
          </div>
        )}
        {!disabled && (
          <input
            type="file"
            ref={fileInputRef}
            accept="image/*"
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
            className="flex-1 bg-[#0ea5e9] text-white font-medium px-4 py-2 rounded-md hover:bg-sky-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? 'Subiendo...' : <><UploadCloud size={18} /> Subir Imagen</>}
          </button>
        )}
        {currentImageUrl && !file && !disabled && (
          <button
            onClick={handleDelete}
            disabled={uploading}
            className="flex-1 bg-red-600 text-white font-medium px-4 py-2 rounded-md hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {uploading ? 'Eliminando...' : <><XCircle size={18} /> Eliminar Imagen</>}
          </button>
        )}
      </div>
    </div>
  );
};