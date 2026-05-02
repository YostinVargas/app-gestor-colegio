import { Component } from '@angular/core';
import { ProfesorService } from '../../../services/profesor.service';
import { HorarioService } from '../../../services/horario.service';
import { SeccionService } from '../../../services/seccion.service';
import { MateriaService } from '../../../services/materia.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Profesor } from '../../../models/profesor.model';
import { Materia } from '../../../models/materia.model';
import { SeccionLectiva } from '../../../models/seccion.model';
import { MatCardModule } from "@angular/material/card";
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';


// BloqueHorario se puede definir localmente si no existe modelo global
interface BloqueHorario {
  id: number;
  hora: string;
  especial?: 'recreo' | 'almuerzo';
}

@Component({
  selector: 'app-guardar-horario',
  standalone: true,
  imports: [RouterModule,CommonModule, FormsModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './guardar-horario.component.html',
  styleUrls: ['./guardar-horario.component.css']
})
export class GuardarHorarioComponent {
  profesoresPorCelda: { [bloqueId: number]: { [dia: string]: number } } = {};
  profesoresMateriaPorCelda: { [bloqueId: number]: { [dia: string]: number } } = {}; // id_profesor_materia
  mostrarModalProfesor = false;
  profesoresMateria: Profesor[] = [];
  seleccionProfesor: number | null = null;
  bloqueSeleccionado: number | null = null;
  diaSeleccionado: string | null = null;
  materias: Materia[] = [];
  bloques: BloqueHorario[] = [];
  secciones: SeccionLectiva[] = [];
  dias: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];
  seccionSeleccionada: number | null = null;
  horario: { [bloqueId: number]: { [dia: string]: number | null } } = {};
  // Celdas con conflicto (clave: `${bloqueId}-${idDiaSemana}`)
  celdasConflicto: Set<string> = new Set();

  constructor(
    private horarioService: HorarioService,
    private materiaService: MateriaService,
    private seccionService: SeccionService,
    private dialog: MatDialog,
    private profesorService: ProfesorService
  ) {
    this.cargarBloques();
    this.cargarMaterias();
    this.cargarSecciones();
  }

  private getCodigoRespuesta(resp: any): number {
    if (resp == null) return -1;
    if (typeof resp === 'number') return resp;
    const claves = ['respuesta', 'message', 'mensaje', 'code', 'codigo'];
    for (const k of claves) {
      if (resp[k] !== undefined && resp[k] !== null) {
        const num = Number(resp[k]);
        return Number.isNaN(num) ? -1 : num;
      }
    }
    return -1;
  }

  cargarSecciones() {
    this.seccionService.listarSeccionLectiva().subscribe((secciones: SeccionLectiva[]) => {
      this.secciones = secciones;
      if (this.secciones.length > 0) {
        this.seccionSeleccionada = this.secciones[0].id_seccion_lectiva;
      }
    });
  }

  cargarMaterias() {
    this.materiaService.listar().subscribe((materias: any[]) => {
      // Asegurar que todas las materias tengan minimo_leccion definido
      this.materias = materias.map(m => ({
        ...m,
        minimo_leccion: m.minimo_leccion ?? 1
      }));
    });
  }

  onMateriaChange(bloqueId: number, dia: string) {
    const materiaId = this.horario[bloqueId][dia];
    if (!materiaId) return;
    const materia = this.materias.find(m => m.id_materia === materiaId);
    if (!materia) return;
    this.bloqueSeleccionado = bloqueId;
    this.diaSeleccionado = dia;
    this.seleccionProfesor = null;
    // Consultar profesores asignados a la materia
    this.profesorService.consultarPorMateria(materiaId).subscribe((profesores: any[]) => {
      // Adaptar para que todos tengan nombre completo en la propiedad 'nombre'
      this.profesoresMateria = profesores.map(p => ({
        ...p,
        nombre: p.nombre_profesor || p.nombre // compatibilidad
      }));
      if (this.profesoresMateria.length === 0) {
        this.mostrarMensaje('No hay profesores asignados a esta materia.', false);
        // Limpiar la selección de materia en la celda
        this.horario[bloqueId][dia] = null;
        return;
      }
      this.mostrarModalProfesor = true;
    });
  }


  seleccionarProfesor(profesorId: number) {
    this.seleccionProfesor = profesorId;
  }

  confirmarProfesor() {
    if (!this.bloqueSeleccionado || !this.diaSeleccionado || !this.seleccionProfesor) {
      this.mostrarModalProfesor = false;
      return;
    }
    const bloqueId = this.bloqueSeleccionado;
    const dia = this.diaSeleccionado;
    const materiaId = this.horario[bloqueId][dia];
    const materia = this.materias.find(m => m.id_materia === materiaId);
    if (!materia) {
      this.mostrarModalProfesor = false;
      return;
    }
    const minimo = materia.minimo_leccion || 1;
    const bloqueIdx = this.bloques.findIndex(b => b.id === bloqueId);
    if (bloqueIdx === -1) {
      this.mostrarModalProfesor = false;
      return;
    }
    // Buscar el id_profesor_materia seleccionado
    const profesorSeleccionado = this.profesoresMateria.find(p => p.id_profesor === this.seleccionProfesor);
    const id_profesor_materia = profesorSeleccionado?.id_profesor_materia;
    for (let i = 0; i < minimo; i++) {
      const bloque = this.bloques[bloqueIdx + i];
      if (!bloque || bloque.especial) break;
      if (!this.horario[bloque.id][dia]) {
        this.horario[bloque.id][dia] = materiaId;
      }
      // Guardar el id_profesor_materia en la estructura auxiliar (clave para guardar correctamente)
      if (!this.profesoresMateriaPorCelda[bloque.id]) this.profesoresMateriaPorCelda[bloque.id] = {};
      if (id_profesor_materia !== undefined) {
        this.profesoresMateriaPorCelda[bloque.id][dia] = id_profesor_materia;
      }
      // Guardar el id del profesor solo para mostrar el nombre en la celda
      if (!this.profesoresPorCelda[bloque.id]) this.profesoresPorCelda[bloque.id] = {};
      this.profesoresPorCelda[bloque.id][dia] = this.seleccionProfesor;
    }
    this.mostrarModalProfesor = false;
  }

  cargarBloques() {
    this.horarioService.listarBloques().subscribe((bloques: any[]) => {
      // Mapear la respuesta del endpoint a la estructura esperada
      this.bloques = bloques.map(b => ({
        id: b.id_bloque_horario,
        hora: b.bloque_horario
      }));
      this.limpiar();
    });
  }

  limpiar() {
    this.celdasConflicto.clear();
    this.horario = {};
    for (const bloque of this.bloques) {
      this.horario[bloque.id] = {};
      for (const dia of this.dias) {
        this.horario[bloque.id][dia] = null;
      }
    }
  }

  private keyCelda(bloqueId: number, dia: string): string {
    const idDia = this.dias.indexOf(dia) + 1;
    return `${bloqueId}-${idDia}`;
  }

  isCeldaConflicto(bloqueId: number, dia: string): boolean {
    return this.celdasConflicto.has(this.keyCelda(bloqueId, dia));
  }

  marcarConflictos(lecciones: Array<{ id_bloque_horario: number; id_dia_semana: number }>, indicesConflictos: number[]): void {
    this.celdasConflicto.clear();
    for (const indice of indicesConflictos) {
      if (indice >= 0 && indice < lecciones.length) {
        const leccion = lecciones[indice];
        this.celdasConflicto.add(`${leccion.id_bloque_horario}-${leccion.id_dia_semana}`);
      }
    }
  }

 guardar() {
  if (!this.seccionSeleccionada) {
    this.mostrarMensaje('Seleccione una sección lectiva.', false);
    return;
  }

  this.celdasConflicto.clear();

  // 1. Guardar o reutilizar horario (SP devuelve id_horario)
  this.horarioService.guardar({ id_seccion_lectiva: this.seccionSeleccionada }).subscribe({
    next: (resp: any) => {
      const codeGuardar = this.getCodigoRespuesta(resp);
      if (codeGuardar === -1) {
        this.mostrarMensaje('Error al guardar el horario.', false);
        return;
      }

      const id_horario = resp.id_horario;
      if (!id_horario) {
        this.mostrarMensaje('No se pudo obtener el id_horario.', false);
        return;
      }

      // 2. Construir el arreglo de lecciones
      const lecciones: any[] = [];
      for (const bloque of this.bloques) {
        for (const dia of this.dias) {
          const id_materia = this.horario[bloque.id][dia];
          const id_profesor_materia = this.profesoresMateriaPorCelda[bloque.id]?.[dia];

          if (id_materia && id_profesor_materia) {
            lecciones.push({
              id_horario,
              id_bloque_horario: bloque.id,
              id_profesor_materia,
              id_division: 'DIV-1',
              id_dia_semana: this.dias.indexOf(dia) + 1
            });
          }
        }
      }

      // 3. Guardar las lecciones
      this.horarioService.guardarLecciones({ lecciones }).subscribe({
        next: (resp: any) => {
          
          const code = this.getCodigoRespuesta(resp);
      
          if (code === 1) {
            this.celdasConflicto.clear();
            this.mostrarMensaje(
              'Horario creado y lecciones guardadas correctamente.',
              true
            );
          } else if (code === 3) {
            const conflictos = resp.conflictos || [];
            this.marcarConflictos(lecciones, conflictos);
            this.mostrarMensaje(
              'El horario se guardó, Lecciones no guardadas: Profesores ya se encuentran asignados a otro horario.',
              false
            );
          } else {
            this.celdasConflicto.clear();
            this.mostrarMensaje(
              'Horario ya existía, se actualizaron las lecciones.',
              true
            );
          }
        },
        error: (err) => {
          console.error('Error HTTP al guardar lecciones:', err);
          this.mostrarMensaje('Error al guardar las lecciones.', false);
        }
      });
      
    },
    error: () => {
      this.mostrarMensaje('Error al guardar el horario.', false);
    }
  });
}

  getNombreProfesor(bloqueId: number, dia: string): string {
    const id = this.profesoresPorCelda && this.profesoresPorCelda[bloqueId] && this.profesoresPorCelda[bloqueId][dia];
    if (!id) return '';
    const prof = this.profesoresMateria.find((p: Profesor) => p.id_profesor === id);
    return prof ? prof.nombre : 'Asignado';
  }

  public mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }
}
