import { Component, OnInit, OnDestroy, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatTooltipModule } from '@angular/material/tooltip';
import { Subject, takeUntil, finalize, debounceTime, distinctUntilChanged } from 'rxjs';

import { SeccionService } from '../../../services/seccion.service';
import { HorarioService } from '../../../services/horario.service';
import { SeccionLectiva, HorarioCompleto } from '../../../models/horario.model';
import { LoadingComponent } from '../../../shared/components/loading.component';
import { ErrorComponent } from '../../../shared/components/error.component';
import { ExtraerMateriaPipe, ExtraerProfesorPipe } from '../../../shared/pipes/horario.pipe';

interface SeccionesPorAnio {
  anio: number;
  secciones: SeccionLectiva[];
}

@Component({
  selector: 'app-listar-horario',
  standalone: true,
  imports: [
    CommonModule, 
    RouterModule, 
    MatTableModule, 
    MatButtonModule, 
    MatIconModule, 
    MatDialogModule, 
    MatCardModule,
    MatProgressSpinnerModule,
    MatExpansionModule,
    MatTooltipModule,
    LoadingComponent,
    ErrorComponent
  ],
  templateUrl: './listar-horario.component.html',
  styleUrls: ['./listar-horario.component.css']
})
export class ListarHorarioComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  seccionesPorAnio: SeccionesPorAnio[] = [];
  loading = false;
  loadingHorario = false;
  error: string | null = null;
  seccionCargando: number | null = null;

  constructor(
    private seccionService: SeccionService,
    private horarioService: HorarioService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarSecciones();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private cargarSecciones(): void {
    this.loading = true;
    this.error = null;

    this.seccionService.listarSeccionLectiva()
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => this.loading = false)
      )
      .subscribe({
        next: (secciones: SeccionLectiva[]) => {
          this.seccionesPorAnio = this.agruparSeccionesPorAnio(secciones);
          this.horarioService.actualizarSecciones(secciones);
        },
        error: (error) => {
          console.error('Error cargando secciones:', error);
          this.error = 'Error al cargar las secciones. Intente nuevamente.';
        }
      });
  }

  private agruparSeccionesPorAnio(secciones: SeccionLectiva[]): SeccionesPorAnio[] {
    const grupos: { [anio: number]: SeccionLectiva[] } = {};
    
    // Ordenar secciones por año (descendente) y nombre
    const seccionesOrdenadas = secciones.sort((a, b) => {
      if (b.anio !== a.anio) return b.anio - a.anio;
      return (a.nombre_seccion || '').localeCompare(b.nombre_seccion || '');
    });

    // Agrupar por año
    for (const seccion of seccionesOrdenadas) {
      if (!grupos[seccion.anio]) {
        grupos[seccion.anio] = [];
      }
      grupos[seccion.anio].push(seccion);
    }

    // Convertir a array y ordenar por año descendente
    return Object.keys(grupos)
      .map(anio => ({
        anio: Number(anio),
        secciones: grupos[Number(anio)]
      }))
      .sort((a, b) => b.anio - a.anio);
  }

  verHorario(seccion: SeccionLectiva): void {
    // Evitar múltiples clics
    if (this.seccionCargando === seccion.id_seccion_lectiva) {
      return;
    }

    this.seccionCargando = seccion.id_seccion_lectiva;
    this.loadingHorario = true;
    this.error = null;

    this.horarioService.obtenerHorarioCompleto(seccion)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loadingHorario = false;
          this.seccionCargando = null;
        })
      )
      .subscribe({
        next: (horarioCompleto) => {
          if (!horarioCompleto) {
            this.mostrarMensaje('No hay horario asignado a esta sección.', false);
            return;
          }
          
          this.abrirDialogoHorario(horarioCompleto);
        },
        error: (error) => {
          console.error('Error obteniendo horario:', error);
          this.mostrarMensaje('Error al consultar el horario.', false);
        }
      });
  }

  private abrirDialogoHorario(horarioCompleto: HorarioCompleto): void {
    this.dialog.open(HorarioSeccionDialogComponent, {
      width: '95vw',
      maxWidth: '1400px',
      height: '90vh',
      maxHeight: '90vh',
      data: horarioCompleto,
      disableClose: false,
      panelClass: 'horario-dialog-panel'
    });
  }

  public mostrarMensaje(mensaje: string, tipo: boolean): void {
    import('../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }

  recargar(): void {
    this.horarioService.limpiarCache();
    this.cargarSecciones();
  }

  estaCargandoHorario(seccion: SeccionLectiva): boolean {
    return this.seccionCargando === seccion.id_seccion_lectiva;
  }

  obtenerTotalSecciones(): number {
    return this.seccionesPorAnio.reduce((total, grupo) => total + grupo.secciones.length, 0);
  }
}

@Component({
  selector: 'app-horario-seccion-dialog',
  standalone: true,
     imports: [
     CommonModule, 
     MatTableModule, 
     MatButtonModule, 
     MatIconModule, 
     MatDialogModule, 
     MatCardModule,
     ExtraerMateriaPipe,
     ExtraerProfesorPipe
   ],
     template: `
     <h2 mat-dialog-title>
       <mat-icon class="me-2">schedule</mat-icon>
       Horario de {{ data.seccion.nombre_seccion }} ({{ data.seccion.anio }})
     </h2>
     <mat-dialog-content>
       <div *ngIf="data.bloques && data.bloques.length > 0; else sinHorario">
         <div class="horario-info">
           <div class="d-flex align-items-center justify-content-between">
             <div>
               <h4 class="mb-2">
                 <mat-icon class="me-2">info</mat-icon>
                 Resumen del Horario
               </h4>
               <p class="mb-1">
                 <strong>{{ data.bloques.length }}</strong> bloques de horario
               </p>
               <p class="mb-0 text-muted">
                 <small>Horario completo de la semana</small>
               </p>
             </div>
             <div class="text-end">
               <div class="badge bg-primary fs-6">{{ data.seccion.anio }}</div>
             </div>
           </div>
         </div>
        <div class="table-container">
          <table mat-table [dataSource]="data.bloques" class="mat-elevation-z8 w-100">
            <ng-container matColumnDef="bloque">
              <th mat-header-cell *matHeaderCellDef class="bloque-header"> Bloque </th>
              <td mat-cell *matCellDef="let b" class="bloque-cell">{{ b.bloque }}</td>
            </ng-container>
            <ng-container matColumnDef="lunes">
              <th mat-header-cell *matHeaderCellDef> Lunes </th>
              <td mat-cell *matCellDef="let b">
                <div class="horario-cell">
                  <div class="materia">{{ b.lunes | extraerMateria }}</div>
                  <div class="profesor">{{ b.lunes | extraerProfesor }}</div>
                </div>
              </td>
            </ng-container>
            <ng-container matColumnDef="martes">
              <th mat-header-cell *matHeaderCellDef> Martes </th>
              <td mat-cell *matCellDef="let b">
                <div class="horario-cell">
                  <div class="materia">{{ b.martes | extraerMateria }}</div>
                  <div class="profesor">{{ b.martes | extraerProfesor }}</div>
                </div>
              </td>
            </ng-container>
            <ng-container matColumnDef="miercoles">
              <th mat-header-cell *matHeaderCellDef> Miércoles </th>
              <td mat-cell *matCellDef="let b">
                <div class="horario-cell">
                  <div class="materia">{{ b.miercoles | extraerMateria }}</div>
                  <div class="profesor">{{ b.miercoles | extraerProfesor }}</div>
                </div>
              </td>
            </ng-container>
            <ng-container matColumnDef="jueves">
              <th mat-header-cell *matHeaderCellDef> Jueves </th>
              <td mat-cell *matCellDef="let b">
                <div class="horario-cell">
                  <div class="materia">{{ b.jueves | extraerMateria }}</div>
                  <div class="profesor">{{ b.jueves | extraerProfesor }}</div>
                </div>
              </td>
            </ng-container>
            <ng-container matColumnDef="viernes">
              <th mat-header-cell *matHeaderCellDef> Viernes </th>
              <td mat-cell *matCellDef="let b">
                <div class="horario-cell">
                  <div class="materia">{{ b.viernes | extraerMateria }}</div>
                  <div class="profesor">{{ b.viernes | extraerProfesor }}</div>
                </div>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columnas"></tr>
            <tr mat-row *matRowDef="let row; columns: columnas;"></tr>
          </table>
        </div>
      </div>
      <ng-template #sinHorario>
        <div class="text-center mt-4">
          <mat-icon style="font-size: 48px; color: #ccc;">event_busy</mat-icon>
          <p style="color: #666; margin-top: 1rem;">No hay horario registrado para esta sección</p>
        </div>
      </ng-template>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close color="warn">
        <mat-icon>close</mat-icon> Cerrar
      </button>
    </mat-dialog-actions>
  `,
     styles: [`
     .horario-info {
       background-color: #f8f9fa;
       padding: 1.5rem;
       border-radius: 8px;
       border-left: 4px solid #007bff;
       margin-bottom: 1.5rem;
     }
     
     .table-container {
       overflow-x: auto;
       max-height: 70vh;
       border-radius: 8px;
       box-shadow: 0 2px 8px rgba(0,0,0,0.1);
     }
     
     .bloque-header {
       background-color: #f8f9fa;
       font-weight: bold;
       min-width: 140px;
       font-size: 1rem;
     }
     
     .bloque-cell {
       font-weight: 500;
       background-color: #f8f9fa;
       font-size: 0.95rem;
     }
     
     .mat-mdc-table {
       width: 100%;
       border-radius: 8px;
     }
     
     .mat-mdc-header-cell,
     .mat-mdc-cell {
       padding: 16px 12px;
       text-align: center;
       border-right: 1px solid #e0e0e0;
     }
     
     .mat-mdc-header-cell:first-child,
     .mat-mdc-cell:first-child {
       text-align: left;
       border-left: none;
     }
     
     .mat-mdc-header-cell:last-child,
     .mat-mdc-cell:last-child {
       border-right: none;
     }
     
     .horario-cell {
       display: flex;
       flex-direction: column;
       align-items: center;
       min-height: 50px;
       justify-content: center;
       padding: 8px 4px;
     }
     
     .materia {
       font-weight: 600;
       font-size: 1rem;
       color: #333;
       margin-bottom: 4px;
     }
     
     .profesor {
       font-size: 0.85rem;
       color: #666;
       font-style: italic;
     }
     
     .mat-mdc-cell {
       padding: 12px 8px;
       vertical-align: middle;
     }
     
     /* Estilos para el diálogo completo */
     :host {
       display: block;
       height: 100%;
     }
     
     mat-dialog-content {
       padding: 24px;
       height: calc(100% - 120px);
       overflow-y: auto;
     }
     
     mat-dialog-actions {
       padding: 16px 24px;
       border-top: 1px solid #e0e0e0;
       background-color: #fafafa;
     }
     
     h2[mat-dialog-title] {
       padding: 24px 24px 0 24px;
       margin: 0;
       font-size: 1.5rem;
       font-weight: 600;
       color: #333;
     }
     
     .badge {
       padding: 8px 16px;
       border-radius: 20px;
       font-weight: 600;
       font-size: 1rem;
     }
     
     .bg-primary {
       background-color: #007bff !important;
       color: white;
     }
     
     .fs-6 {
       font-size: 1rem !important;
     }
     
     .d-flex {
       display: flex !important;
     }
     
     .align-items-center {
       align-items: center !important;
     }
     
     .justify-content-between {
       justify-content: space-between !important;
     }
     
     .text-end {
       text-align: right !important;
     }
     
     .mb-0 {
       margin-bottom: 0 !important;
     }
     
     .mb-1 {
       margin-bottom: 0.25rem !important;
     }
     
     .mb-2 {
       margin-bottom: 0.5rem !important;
     }
     
     .me-1 {
       margin-right: 0.25rem !important;
     }
     
     .me-2 {
       margin-right: 0.5rem !important;
     }
   `]
})
export class HorarioSeccionDialogComponent {
  columnas = ['bloque', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes'];
  
  constructor(@Inject(MAT_DIALOG_DATA) public data: HorarioCompleto) {}
}
