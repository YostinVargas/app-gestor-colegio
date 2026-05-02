export interface Horario {
  id_horario: number;
  id_seccion_lectiva: number;
}

export interface BloqueHorario {
  id_bloque_horario?: number;
  id_seccion_lectiva: number
  bloque: string;
  lunes?: string;
  martes?: string;
  miercoles?: string;
  jueves?: string;
  viernes?: string;
}

export interface SeccionLectiva {
  id_seccion_lectiva: number;
  nombre_seccion: string;
  anio: number;
  id_grado?: number;
  id_numero_seccion?: number;
}

export interface HorarioCompleto {
  seccion: SeccionLectiva;
  bloques: BloqueHorario[];
} 