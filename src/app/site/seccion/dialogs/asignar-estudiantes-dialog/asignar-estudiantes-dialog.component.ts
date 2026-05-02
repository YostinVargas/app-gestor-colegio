import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule, MatDialog } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { EstudianteService } from '../../../../services/estudiante.service';
import { SeccionService } from '../../../../services/seccion.service';
import { DivisionService } from '../../../../services/division.service';
import { Division } from '../../../../models/division.model';
import { Estudiante } from '../../../../models/estudiante.model';

@Component({
  selector: 'app-asignar-estudiantes-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatListModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule
  ],
  template: `
    <h2 mat-dialog-title>Asignar Estudiantes a Sección Lectiva</h2>
    <mat-dialog-content>
      <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 1rem;">
        <mat-label>Seleccionar División</mat-label>
        <mat-select [(ngModel)]="divisionSeleccionada" (selectionChange)="onDivisionChange()">
          <mat-option *ngFor="let division of divisiones" [value]="division">
            {{ division.nombre }}
          </mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 1rem;">
        <mat-label>Buscar estudiante</mat-label>
        <input matInput [(ngModel)]="filtro" 
               placeholder="Nombre, apellido o identificación" 
               (keyup)="aplicarFiltro()">
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>

      <mat-selection-list #estudiantesList [(ngModel)]="estudiantesSeleccionados" [multiple]="false">
        <mat-list-option *ngFor="let estudiante of estudiantesFiltrados" [value]="estudiante">
          {{ estudiante.nombre }} {{ estudiante.apellido }} - {{ estudiante.identificacion }}
        </mat-list-option>
      </mat-selection-list>

      <div *ngIf="estudiantesFiltrados.length === 0" 
           style="text-align: center; padding: 1rem; color: #666;">
        No hay estudiantes disponibles para mostrar
      </div>
    </mat-dialog-content>

    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancelar</button>
      <button mat-raised-button 
              color="primary" 
              [disabled]="estudiantesSeleccionados.length === 0"
              (click)="onConfirm()">
        Asignar Estudiantes
      </button>
    </mat-dialog-actions>
  `
})
export class AsignarEstudiantesDialogComponent implements OnInit {
  filtro: string = '';
  estudiantes: Estudiante[] = [];
  estudiantesFiltrados: Estudiante[] = [];
  estudiantesSeleccionados: any[] = [];
  divisiones: Division[] = [];
  divisionSeleccionada?: Division;
  divisionSeccionLectiva?: any;
  divisionesSeccionLectiva: any[] = [];

  constructor(
    public dialogRef: MatDialogRef<AsignarEstudiantesDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private estudianteService: EstudianteService,
    private seccionService: SeccionService,
    private divisionService: DivisionService,
    private dialog: MatDialog
  ) {
    this.cargarEstudiantes();
  }

  ngOnInit() {
    this.cargarDivisiones();
    this.cargarDivisionesSeccionLectiva();
  }

  cargarDivisiones() {
    this.divisionService.listar().subscribe({
      next: (divisiones) => {
        this.divisiones = divisiones;
      },
      error: (error) => this.mostrarMensaje('Error cargando divisiones:', false)
    });
  }

  cargarEstudiantes() {
    this.estudianteService.listar().subscribe({
      next: (estudiantes) => {
        this.estudiantes = estudiantes;
        this.estudiantesFiltrados = [...estudiantes];
      },
      error: (error) => this.mostrarMensaje('Error cargando estudiantes:', false)
    });
  }

  cargarDivisionesSeccionLectiva() {
    if (this.data.seccionLectiva?.id_seccion_lectiva) {
      this.seccionService.consultarDivisionSeccionLectiva(this.data.seccionLectiva.id_seccion_lectiva).subscribe({
        next: (divisionesSeccion) => {
          this.divisionesSeccionLectiva = divisionesSeccion;
        },
        error: (error) => this.mostrarMensaje('Error cargando divisiones de la sección:', false)
      });
    }
  }

  onDivisionChange() {
    if (this.divisionSeleccionada && this.data.seccionLectiva?.id_seccion_lectiva) {
      this.divisionSeccionLectiva = this.divisionesSeccionLectiva.find(d => 
        d.id_division === this.divisionSeleccionada?.id_division
      );
    }
  }

  aplicarFiltro() {
    if (!this.filtro.trim()) {
      this.estudiantesFiltrados = [...this.estudiantes];
      return;
    }
    
    const filtroLower = this.filtro.toLowerCase();
    this.estudiantesFiltrados = this.estudiantes.filter(estudiante =>
      estudiante.nombre.toLowerCase().includes(filtroLower) ||
      estudiante.apellido.toLowerCase().includes(filtroLower) ||
      estudiante.identificacion.toString().includes(this.filtro)
      
    );
  }

  onCancel() {
    this.dialogRef.close();
  }

  public mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }

  onConfirm() {
    if (!this.divisionSeccionLectiva || !this.estudiantesSeleccionados[0]) {
      this.mostrarMensaje('Debe seleccionar una división y un estudiante', false);
      return;
    }

    const asignacion = {
      id_estudiante: this.estudiantesSeleccionados[0].id_estudiante,
      id_seccion_lectiva_division: this.divisionSeccionLectiva.id_seccion_lectiva_division
    };

    this.estudianteService.asignarSeccion(asignacion).subscribe({
      next: () => {
        this.dialogRef.close(true);
        this.mostrarMensaje('Estudiantes asignados correctamente', true);
      },
      error: (error) => {
        this.mostrarMensaje('Error asignando estudiantes:', false);
        this.dialogRef.close(false);
      }
    });
  }
}
