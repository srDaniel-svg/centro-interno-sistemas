export interface NavLink {
  label: string;
  href: string;
  path?: string; // Añadimos una ruta para react-router-dom
}

export interface WhatsAppGroup {
  id: string;
  semester: string;
  description: string;
  link: string; // Añadimos un enlace para el grupo de WhatsApp
}

export interface Meeting {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
}

export interface Schedule {
  id: string;
  semester: string;
  title: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  image: string;
  phone?: string; // Añadimos un número de teléfono opcional para los representantes
}

export interface Researcher extends Person {
  topic: string;
}