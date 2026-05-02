import { Routes } from '@angular/router';

// 📌 Inicio
import { InicioComponent } from './site/inicio/inicio.component';

// 📌 Estudiante
import { ListarEstudianteComponent } from './site/estudiante/listar-estudiante/listar-estudiante.component';
import { GuardarEstudianteComponent } from './site/estudiante/guardar-estudiante/guardar-estudiante.component';
import { ActualizarEstudianteComponent } from './site/estudiante/actualizar-estudiante/actualizar-estudiante.component';

// 📌 Grado
import { ListarGradoComponent } from './site/grado/listar-grado/listar-grado.component';

// 📌 División
import { ListarDivisionComponent } from './site/division/listar-division/listar-division.component';

// 📌 Horario
import { ListarHorarioComponent } from './site/horario/listar-horario/listar-horario.component';
import { GuardarHorarioComponent } from './site/horario/guardar-horario/guardar-horario.component';

// 📌 Materia
import { ListarMateriaComponent } from './site/materia/listar-materia/listar-materia.component';
import { GuardarmateriaComponent } from './site/materia/guardar-materia/guardar-materia.component';
import { ActualizarMateriaComponent } from './site/materia/actualizar-materia/actualizar-materia.component';

// 📌 Profesor
import { ListarProfesorComponent } from './site/profesor/listar-profesor/listar-profesor.component';
import { GuardarProfesorComponent } from './site/profesor/guardar-profesor/guardar-profesor.component';
import { ActualizarProfesorComponent } from './site/profesor/actualizar-profesor/actualizar-profesor.component';

// 📌 Reporte
import { ListarReporteComponent } from './site/reporte/listar-reporte/listar-reporte.component';
import { RegistrarReporteComponent } from './site/reporte/registrar-reporte/registrar-reporte.component';

// 📌 Sección
import { ListarSeccionComponent } from './site/seccion/listar-seccion/listar-seccion.component';
import { GuardarSeccionComponent } from './site/seccion/guardar-seccion/guardar-seccion.component';
import { ActualizarSeccionComponent } from './site/seccion/actualizar-seccion/actualizar-seccion.component';

// 📌 Tipo Asistencia
import { ListarTipoAsistenciaComponent } from './site/tipo-asistencia/listar-tipo-asistencia/listar-tipo-asistencia.component';
import { GuardarTipoAsistenciaComponent } from './site/tipo-asistencia/guardar-tipo-asistencia/guardar-tipo-asistencia.component';
import { ActualizarTipoAsistenciaComponent } from './site/tipo-asistencia/actualizar-tipo-asistencia/actualizar-tipo-asistencia.component';

// 📌 Día Semana
import { ListarDiaSemanaComponent } from './site/dia-semana/listar-dia-semana/listar-dia-semana.component';

export const routes: Routes = [
  // Inicio
  { path: '', redirectTo: 'inicio', pathMatch: 'full' },
  { path: 'inicio', component: InicioComponent },

  // Estudiante
  { path: 'estudiante/listar', component: ListarEstudianteComponent },
  { path: 'estudiante/guardar', component: GuardarEstudianteComponent },
  { path: 'estudiante/actualizar/:id', component: ActualizarEstudianteComponent },

  // Grado
  { path: 'grado/listar', component: ListarGradoComponent },

  // División
  { path: 'division/listar', component: ListarDivisionComponent },

  // Horario
  { path: 'horario/listar', component: ListarHorarioComponent },
  { path: 'horario/guardar', component: GuardarHorarioComponent },

  // Materia
  { path: 'materia/listar', component: ListarMateriaComponent },
  { path: 'materia/guardar', component: GuardarmateriaComponent },
  { path: 'materia/actualizar/:id', component: ActualizarMateriaComponent },

  // Profesor
  { path: 'profesor/listar', component: ListarProfesorComponent },
  { path: 'profesor/guardar', component: GuardarProfesorComponent },
  { path: 'profesor/actualizar/:id', component: ActualizarProfesorComponent },
  
  // Reporte
  { path: 'reporte/listar', component: ListarReporteComponent },
  { path: 'reporte/registrar', component: RegistrarReporteComponent },

  // Sección
  { path: 'seccion/listar', component: ListarSeccionComponent },
  { path: 'seccion/guardar', component: GuardarSeccionComponent },
  { path: 'seccion/actualizar/:id', component: ActualizarSeccionComponent },

  // Tipo Asistencia
  { path: 'tipo-asistencia/listar', component: ListarTipoAsistenciaComponent },
  { path: 'tipo-asistencia/guardar', component: GuardarTipoAsistenciaComponent },
  { path: 'tipo-asistencia/actualizar/:id', component: ActualizarTipoAsistenciaComponent },

  // Día Semana
  { path: 'dia-semana/listar', component: ListarDiaSemanaComponent },
];
