export interface Profesor {
  id_profesor: number;
  identificacion: string;
  nombre: string;
  nombre_profesor: string;
  apellido: string;
  correo: string;
  telefono: string;
  estado: string; // char(1)
  id_profesor_materia?: number; // opcional, si se usa en alguna parte
} 