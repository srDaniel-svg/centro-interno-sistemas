export interface NavLink {
  label: string;
  href: string;
  path?: string; // Añadimos una ruta para react-router-dom
}

export interface WhatsAppGroup {
  id: string;
  semester: string;
  description: string;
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
}

export interface Researcher extends Person {
  topic: string;
}