import { Injectable } from '@angular/core';
import { BloqueHorario } from '../models/horario.model';

@Injectable({
  providedIn: 'root'
})
export class HorarioUtilsService {

  constructor() { }

  /**
   * Extrae la materia de un string de horario
   */
  extraerMateria(horarioString: string): string {
    if (!horarioString || horarioString === '-') {
      return '-';
    }
    
    if (horarioString.includes(' - ')) {
      return horarioString.split(' - ')[0];
    }
    
    return horarioString;
  }

  /**
   * Extrae el profesor de un string de horario
   */
  extraerProfesor(horarioString: string): string {
    if (!horarioString || horarioString === '-') {
      return '-';
    }
    
    if (horarioString.includes(' - ')) {
      return horarioString.split(' - ')[1];
    }
    
    return horarioString;
  }

  /**
   * Obtiene todas las materias únicas de un horario
   */
  obtenerMateriasUnicas(bloques: BloqueHorario[]): string[] {
    const materias = new Set<string>();
    
    bloques.forEach(bloque => {
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
      dias.forEach(dia => {
        const valor = bloque[dia as keyof BloqueHorario] as string;
        if (valor && valor !== '-') {
          const materia = this.extraerMateria(valor);
          if (materia !== '-') {
            materias.add(materia);
          }
        }
      });
    });
    
    return Array.from(materias).sort();
  }

  /**
   * Obtiene todos los profesores únicos de un horario
   */
  obtenerProfesoresUnicos(bloques: BloqueHorario[]): string[] {
    const profesores = new Set<string>();
    
    bloques.forEach(bloque => {
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
      dias.forEach(dia => {
        const valor = bloque[dia as keyof BloqueHorario] as string;
        if (valor && valor !== '-') {
          const profesor = this.extraerProfesor(valor);
          if (profesor !== '-') {
            profesores.add(profesor);
          }
        }
      });
    });
    
    return Array.from(profesores).sort();
  }

  /**
   * Cuenta las horas por materia en un horario
   */
  contarHorasPorMateria(bloques: BloqueHorario[]): { [materia: string]: number } {
    const conteo: { [materia: string]: number } = {};
    
    bloques.forEach(bloque => {
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
      dias.forEach(dia => {
        const valor = bloque[dia as keyof BloqueHorario] as string;
        if (valor && valor !== '-') {
          const materia = this.extraerMateria(valor);
          if (materia !== '-') {
            conteo[materia] = (conteo[materia] || 0) + 1;
          }
        }
      });
    });
    
    return conteo;
  }

  /**
   * Obtiene el horario de una materia específica
   */
  obtenerHorarioMateria(bloques: BloqueHorario[], materia: string): BloqueHorario[] {
    return bloques.filter(bloque => {
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
      return dias.some(dia => {
        const valor = bloque[dia as keyof BloqueHorario] as string;
        return valor && this.extraerMateria(valor) === materia;
      });
    });
  }

  /**
   * Obtiene el horario de un profesor específico
   */
  obtenerHorarioProfesor(bloques: BloqueHorario[], profesor: string): BloqueHorario[] {
    return bloques.filter(bloque => {
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
      return dias.some(dia => {
        const valor = bloque[dia as keyof BloqueHorario] as string;
        return valor && this.extraerProfesor(valor) === profesor;
      });
    });
  }

  /**
   * Valida si un horario tiene conflictos (misma materia en el mismo bloque)
   */
  detectarConflictos(bloques: BloqueHorario[]): Array<{bloque: string, materia: string, dias: string[]}> {
    const conflictos: Array<{bloque: string, materia: string, dias: string[]}> = [];
    
    bloques.forEach(bloque => {
      const materiasEnBloque = new Map<string, string[]>();
      
      const dias = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
      dias.forEach(dia => {
        const valor = bloque[dia as keyof BloqueHorario] as string;
        if (valor && valor !== '-') {
          const materia = this.extraerMateria(valor);
          if (materia !== '-') {
            if (!materiasEnBloque.has(materia)) {
              materiasEnBloque.set(materia, []);
            }
            materiasEnBloque.get(materia)!.push(dia);
          }
        }
      });
      
      // Si una materia aparece en más de un día en el mismo bloque, es un conflicto
      materiasEnBloque.forEach((dias, materia) => {
        if (dias.length > 1) {
          conflictos.push({
            bloque: bloque.bloque,
            materia,
            dias
          });
        }
      });
    });
    
    return conflictos;
  }

  /**
   * Formatea un horario para mostrar de manera más legible
   */
  formatearHorarioParaMostrar(bloques: BloqueHorario[]): string {
    if (!bloques || bloques.length === 0) {
      return 'Sin horario asignado';
    }
    
    const materias = this.obtenerMateriasUnicas(bloques);
    const horasPorMateria = this.contarHorasPorMateria(bloques);
    
    return `${bloques.length} bloques, ${materias.length} materias (${Object.values(horasPorMateria).reduce((a, b) => a + b, 0)} horas totales)`;
  }
}
