// Este archivo define las interfaces (formas de los objetos) que se utilizan en toda la aplicación.
// Esto ayuda a TypeScript a entender la estructura de los datos y a prevenir errores.

// Define la estructura para un enlace de navegación.
export interface NavLink {
  label: string; // El texto que se muestra en el enlace (ej. "Inicio").
  href: string; // La URL a la que apunta el enlace (ej. "#whatsapp" o "/whatsapp").
  path?: string; // Ruta opcional para usar con react-router-dom, si es diferente de href.
}

// Define la estructura para un grupo de WhatsApp.
export interface WhatsAppGroup {
  id: string; // Identificador único del grupo.
  semester: string; // Semestre al que pertenece el grupo (ej. "Cuarto Semestre").
  description: string; // Breve descripción del grupo.
  link: string; // Enlace de invitación al grupo de WhatsApp.
}

// Define la estructura para una reunión.
export interface Meeting {
  id: string; // Identificador único de la reunión.
  title: string; // Título de la reunión (ej. "Preparación Exámenes Finales").
  description: string; // Descripción detallada de la reunión.
  date: string; // Fecha de la reunión (ej. "17 Dec 2025").
  time: string; // Hora de la reunión (ej. "03:30 pm").
  location: string; // Lugar donde se realizará la reunión (ej. "Online - Zoom").
}

// Define la estructura para un horario.
export interface Schedule {
  id: string; // Identificador único del horario.
  semester: string; // Semestre al que corresponde el horario.
  title: string; // Título del horario (ej. "Cuarto Semester Schedule").
  pdf_url?: string; // URL opcional del archivo PDF del horario.
}

// Define la estructura base para una persona (representante o miembro).
export interface Person {
  id: string; // Identificador único de la persona.
  name: string; // Nombre completo de la persona.
  role: string; // Rol de la persona (ej. "Cuarto Semestre", "Activity Lead").
  image: string; // URL de la imagen de perfil de la persona.
  phone?: string; // Número de teléfono opcional para contacto.
}

// Define la estructura para un investigador, extendiendo la interfaz Person.
export interface Researcher extends Person {
  topic: string; // Tema de investigación del investigador (ej. "Biomedical Innovations").
}