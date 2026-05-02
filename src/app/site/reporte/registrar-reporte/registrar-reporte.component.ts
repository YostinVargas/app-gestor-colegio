import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, FormControl, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LeccionService } from '../../../services/leccion.service';
import { EstudianteService } from '../../../services/estudiante.service';
import { TipoAsistenciaService } from '../../../services/tipo-asistencia.service';
import { AsistenciaService } from '../../../services/asistencia.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';
import { HorarioService } from '../../../services/horario.service';
import { ReporteService } from '../../../services/reporte.service';
import { SeccionService } from '../../../services/seccion.service';
import { DiaSemanaService } from '../../../services/dia-semana.service';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-registrar-reporte',
  templateUrl: './registrar-reporte.component.html',
  styleUrls: ['./registrar-reporte.component.css'],
  standalone: true,
  imports: [
    MatIconModule,
    
    CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, MatTableModule, MatCardModule, RouterModule
  ]
})
export class RegistrarReporteComponent implements OnInit {
  lecciones: any[] = [];
  tiposAsistencia: any[] = [];
  estudiantes: any[] = [];
  formulario!: FormGroup;
  displayedColumns: string[] = ['identificacion', 'nombre', 'apellido', 'division', 'asistencia'];
  cargando = false;
  diasSemana: any[] = [];
  bloques: any[] = [];
  seccionesLectivas: any[] = [];
  advertencia: string | null = null;
  leccion: any;
  recreos = [
    { inicio: '09:00 AM', fin: '09:20 AM' },
    { inicio: '02:10 PM', fin: '02:30 PM' }
  ];

  almuerzos = [
    { inicio: '11:20 AM', fin: '12:10 PM' }
  ];
  constructor(
    private dialog: MatDialog,
    private leccionService: LeccionService,
    private estudianteService: EstudianteService,
    private tipoAsistenciaService: TipoAsistenciaService,
    private asistenciaService: AsistenciaService,
    private fb: FormBuilder,
    private horarioService: HorarioService,
    private reporteService: ReporteService,
    private seccionService: SeccionService,
    private diaSemanaService: DiaSemanaService
  ) {}

  ngOnInit(): void {
    this.formulario = this.fb.group({
      id_leccion: [''],
      id_seccion_lectiva: [''],
      id_dia_semana: [''],
      id_bloque_horario: [''],
      asistencias: this.fb.array([])
    });
    this.cargarLecciones();
    this.cargarTiposAsistencia();
    this.cargarBloques();
    this.cargarSeccionesLectivas();
    this.cargarDiasSemana();
  }

  isFormControl(control: AbstractControl | null): control is FormControl {
    return control instanceof FormControl;
  }

  getControl(i: number, campo: string): FormControl {
    return this.asistencias.at(i).get(campo) as FormControl;
  }

  // Retorna el ID del día actual
  obtenerDiaActual(): number | null {
    const dia = new Date().getDay();
    // Convertir el día de la semana de JavaScript (0=Domingo, 1=Lunes, etc.) 
    // al formato de la base de datos (1=Lunes, 2=Martes, etc.)
    const diaSemana = dia === 0 ? 7 : dia; // Domingo = 7, Lunes = 1, etc.
    
    // Buscar el día en el array cargado del servicio
    const diaEncontrado = this.diasSemana.find(d => d.id_dia_semana === diaSemana);
    return diaEncontrado?.id_dia_semana || null;
  }

  private convertirHoraAMinutos(horaStr: string): number {
    // Ejemplo de horaStr: '07:00 AM'
    const [horaMin, ampm] = horaStr.trim().split(' ');
    let [hora, min] = horaMin.split(':').map(Number);
    if (ampm === 'PM' && hora !== 12) hora += 12;
    if (ampm === 'AM' && hora === 12) hora = 0;
    return hora * 60 + min;
  }

  private estaEnRango(rangos: {inicio: string, fin: string}[], minutosActuales: number): boolean {
    return rangos.some(r => {
      const inicio = this.convertirHoraAMinutos(r.inicio);
      const fin = this.convertirHoraAMinutos(r.fin);
      return minutosActuales >= inicio && minutosActuales <= fin;
    });
  }

  // Retorna el ID del bloque actual de la hora actual
  obtenerBloqueActual(): number | null {
    const ahora = new Date();
    const minutosActuales = ahora.getHours() * 60 + ahora.getMinutes();

    const bloque = this.bloques.find(b => {
      const [inicioStr, finStr] = b.bloque_horario.split(' - ');
      const inicio = this.convertirHoraAMinutos(inicioStr);
      const fin = this.convertirHoraAMinutos(finStr);
      return minutosActuales >= inicio && minutosActuales <= fin;
    });

    if (!bloque) {
      if (this.estaEnRango(this.recreos, minutosActuales)) {
        this.advertencia = '¡Advertencia! Es hora de recreo.';
      } else if (this.estaEnRango(this.almuerzos, minutosActuales)) {
        this.advertencia = '¡Advertencia! Es hora de almuerzo.';
      } else {
        this.advertencia = '¡Advertencia! No hay bloque horario para la hora actual.';
      }
    } else {
      this.advertencia = null;
    }

    return bloque?.id_bloque_horario || null;
  }

  // Carga los bloques de la base de datos
  cargarBloques() {
    this.horarioService.listarBloques().subscribe(bloques => {
      this.bloques = bloques;
      const bloqueActualId = this.obtenerBloqueActual();
      if (bloqueActualId) {
        this.formulario.patchValue({
          id_bloque_horario: bloqueActualId
        });
      }
    });
  }

  cargarSeccionesLectivas() {
    this.seccionService.listarSeccionLectiva().subscribe(secciones => {
      this.seccionesLectivas = secciones;
    });
  }

  cargarDiasSemana() {
    this.diaSemanaService.listar().subscribe(dias => {
      this.diasSemana = dias;
      // Establecer el día actual por defecto
      const diaActual = this.obtenerDiaActual();
      if (diaActual) {
        this.formulario.patchValue({ id_dia_semana: diaActual });
      }
    });
  }

  cargarInformacionLeccion() {
    const id_leccion = this.formulario.value.id_leccion;
    if (!id_leccion) return;
    this.leccionService.consultar(id_leccion).subscribe(leccion => {
      this.leccion = leccion;
      this.formulario.patchValue({
        dia: this.leccion.dia,
        bloque_horario: this.leccion.bloque_horario
      });
    });
  }
  
  cargarLecciones() {
    this.leccionService.listar().subscribe(lecciones => {
      this.lecciones = lecciones;
    });
  }

  cargarTiposAsistencia() {
    this.tipoAsistenciaService.listar().subscribe(tipos => {
      this.tiposAsistencia = tipos;
    });
  }

  onLeccionChange() {
    const id_leccion = this.formulario.value.id_leccion;
    if (!id_leccion) return;
    this.cargando = true;
    
    // Primero consultar la lección para obtener los datos completos
    this.leccionService.consultar(id_leccion).subscribe(leccionData => {
      // Convertir el ID del día al nombre del día
      const diaEncontrado = this.diasSemana.find(d => d.id_dia_semana === leccionData.id_dia_semana);
      leccionData.dia = diaEncontrado?.nombre || 'Día no encontrado';
      
      this.leccion = leccionData;
      
      // Actualizar el formulario con los datos de la lección
      this.formulario.patchValue({
        id_seccion_lectiva: leccionData.id_seccion_lectiva,
        id_dia_semana: leccionData.id_dia_semana || this.obtenerDiaActual() || '',
        id_bloque_horario: leccionData.id_bloque_horario || this.obtenerBloqueActual()
      });
      
      // Buscar el horario asociado a la lección
      const leccion = this.lecciones.find(l => l.id_leccion == id_leccion);
      const id_horario = leccion?.id_horario;
      
      if (!id_horario) {
        // Intentar usar directamente el id_seccion_lectiva de la lección
        const id_seccion_lectiva = leccionData.id_seccion_lectiva;
        if (id_seccion_lectiva) {
                        this.estudianteService.listarPorSeccionLectiva(id_seccion_lectiva).subscribe((estudiantes: any[]) => {
              this.estudiantes = estudiantes;
              this.asistencias.clear();
              estudiantes.forEach((est: any) => {
                // Buscar el ID del tipo "Presente" para establecerlo como valor por defecto
                const tipoPresente = this.tiposAsistencia.find(tipo => 
                  tipo.nombre?.toLowerCase().includes('presente') || 
                  tipo.nombre?.toLowerCase().includes('asistió')
                );
                const idTipoAsistenciaDefault = tipoPresente?.id_tipo_asistencia || '';
                
                this.asistencias.push(this.fb.group({
                  id_estudiante_seccion: [est.id_estudiante_seccion],
                  id_tipo_asistencia: [idTipoAsistenciaDefault]
                }));
              });
              this.cargando = false;
            }, error => {
              this.cargando = false;
            });
        } else {
          this.estudiantes = [];
          this.asistencias.clear();
          this.cargando = false;
        }
        return;
      }
      
      this.horarioService.consultar(id_horario).subscribe(horarioArr => {
        
        // Suponiendo que la respuesta es un array, tomar el primero
        const horario = Array.isArray(horarioArr) ? horarioArr[0] : horarioArr;
        const id_seccion_lectiva = horario?.id_seccion_lectiva || leccionData.id_seccion_lectiva;
        
        if (!id_seccion_lectiva) {
          this.estudiantes = [];
          this.asistencias.clear();
          this.cargando = false;
          return;
        }
        
        // Cargar TODOS los estudiantes de la sección lectiva
        this.estudianteService.listarPorSeccionLectiva(id_seccion_lectiva).subscribe((estudiantes: any[]) => {
          this.estudiantes = estudiantes;
          this.asistencias.clear();
          estudiantes.forEach((est: any) => {
            // Buscar el ID del tipo "Presente" para establecerlo como valor por defecto
            const tipoPresente = this.tiposAsistencia.find(tipo => 
              tipo.nombre?.toLowerCase().includes('presente') || 
              tipo.nombre?.toLowerCase().includes('asistió')
            );
            const idTipoAsistenciaDefault = tipoPresente?.id_tipo_asistencia || '';
            
            this.asistencias.push(this.fb.group({
              id_estudiante_seccion: [est.id_estudiante_seccion],
              id_tipo_asistencia: [idTipoAsistenciaDefault]
            }));
          });
          this.cargando = false;
        }, error => {
          this.cargando = false;
        });
      }, error => {
        this.cargando = false;
      });
    }, error => {
      this.cargando = false;
    });
  }

  // Método simplificado para filtrar lecciones
  filtrarLecciones() {
    const { id_seccion_lectiva, id_bloque_horario, id_dia_semana } = this.formulario.value;
    
    // Limpiar selección actual de lección
    this.formulario.patchValue({ id_leccion: '' });
    this.leccion = null;
    this.estudiantes = [];
    this.asistencias.clear();
    
    // Si no hay suficientes filtros seleccionados, no hacer nada
    if (!id_seccion_lectiva || !id_bloque_horario || !id_dia_semana) {
      return; 
    }
    
    this.cargando = true;
    
    // Buscar lecciones que coincidan con los criterios
    this.leccionService.listar().subscribe(todasLasLecciones => {
      // Filtrar lecciones que coincidan con los criterios básicos
      const leccionesFiltradas = todasLasLecciones.filter(leccion => {
        return Number(leccion.id_seccion_lectiva) === Number(id_seccion_lectiva) &&
               Number(leccion.id_bloque_horario) === Number(id_bloque_horario) &&
               Number(leccion.id_dia_semana) === Number(id_dia_semana);
      });
      
      // Convertir IDs de día a nombres para todas las lecciones filtradas
      leccionesFiltradas.forEach(leccion => {
        const diaEncontrado = this.diasSemana.find(d => d.id_dia_semana === leccion.id_dia_semana);
        leccion.dia = diaEncontrado?.nombre || 'Día no encontrado';
      });
      
      // Con la nueva estructura, cada lección ya incluye todas sus divisiones
      if (leccionesFiltradas.length === 1) {
        // Una sola lección encontrada, seleccionarla automáticamente
        const leccionEncontrada = leccionesFiltradas[0];
        this.formulario.patchValue({ id_leccion: leccionEncontrada.id_leccion });
        this.onLeccionChange();
      } else if (leccionesFiltradas.length > 1) {
        // Múltiples lecciones (diferentes materias), mostrar opciones
        this.advertencia = `Se encontraron ${leccionesFiltradas.length} materias diferentes en este bloque horario. 
        Selecciona la materia específica de la lista:`;
        
        this.lecciones = leccionesFiltradas;
        this.cargando = false;
      } else {
        // No se encontró ninguna lección
        this.advertencia = 'No se encontró ninguna lección con los criterios seleccionados.';
        this.cargando = false;
      }
    });
  }

  // Método para limpiar todos los filtros
  limpiarFiltros() {
    this.formulario.patchValue({
      id_seccion_lectiva: '',
      id_bloque_horario: this.obtenerBloqueActual(),
      id_dia_semana: this.obtenerDiaActual() || '',
      id_leccion: ''
    });
    this.leccion = null;
    this.estudiantes = [];
    this.asistencias.clear();
    this.advertencia = null;
    
    // Restaurar todas las lecciones
    this.cargarLecciones();
  }

  get asistencias() {
    return this.formulario.get('asistencias') as FormArray;
  }

  guardar() {
    if (!this.formulario.value.id_leccion) return;
    const fechaHoy = new Date().toISOString().slice(0, 10); // yyyy-mm-dd
    
    const payload = {
      id_leccion: this.formulario.value.id_leccion,
      fecha: fechaHoy,
      asistencias: this.formulario.value.asistencias.map((a: any) => ({
        id_estudiante_seccion: a.id_estudiante_seccion,
        id_tipo_asistencia: a.id_tipo_asistencia
      }))
    };
    
    this.reporteService.guardar(payload).subscribe({
      next: (response) => {
        this.mostrarMensaje('Reporte guardado correctamente.', true);
        
      },
      error: (error) => {
        this.mostrarMensaje('Error al guardar el registro', false);
      }
    });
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