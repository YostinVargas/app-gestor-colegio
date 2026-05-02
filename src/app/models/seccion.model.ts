export interface Seccion {
  id_seccion: number;
  id_grado: number;
  id_numero_seccion: number;
}

// Interfaz para la respuesta del endpoint listar-seccion (secciones básicas)
export interface SeccionBasica {
  grado: string;
  id_seccion: number;
  seccion: string;
}

// Interfaz para sección lectiva
export interface SeccionLectiva {
  anio: number;
  id_seccion: number;
  id_seccion_lectiva: number;
  nombre_seccion: string;
} 