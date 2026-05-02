import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-estudiantes-seccion-dialog',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatIconModule, MatDialogModule, MatButtonModule],
  template: `
    <h2 mat-dialog-title>Estudiantes de la Sección Lectiva: {{ data.seccion?.nombre_seccion }}</h2>
    <mat-dialog-content>
      <table mat-table [dataSource]="data.estudiantes" class="mat-elevation-z8 w-100 mt-2">
       <ng-container matColumnDef="identificacion">
          <th mat-header-cell *matHeaderCellDef> Identificación </th>
          <td mat-cell *matCellDef="let est">{{ est.identificacion }}</td>
        </ng-container>

        <ng-container matColumnDef="nombre">
          <th mat-header-cell *matHeaderCellDef> Nombre </th>
          <td mat-cell *matCellDef="let est">{{ est.nombre }}</td>
        </ng-container>

        <ng-container matColumnDef="apellido">
          <th mat-header-cell *matHeaderCellDef> Apellidos </th>
          <td mat-cell *matCellDef="let est">{{ est.apellido }}</td>
        </ng-container>        

        <ng-container matColumnDef="nombre_division">
          <th mat-header-cell *matHeaderCellDef> División </th>
          <td mat-cell *matCellDef="let est">{{ est.nombre_division }}</td>
        </ng-container>
        <ng-container matColumnDef="correo">
          <th mat-header-cell *matHeaderCellDef> Correo </th>
          <td mat-cell *matCellDef="let est">{{ est.correo }}</td>
        </ng-container>
        <ng-container matColumnDef="telefono">
          <th mat-header-cell *matHeaderCellDef> Teléfono </th>
          <td mat-cell *matCellDef="let est">{{ est.telefono }}</td>
        </ng-container>
        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>
      <div *ngIf="!data.estudiantes || data.estudiantes.length === 0" class="text-center mt-4">
        <mat-icon style="font-size: 48px; color: #ccc;">group_off</mat-icon>
        <p style="color: #666; margin-top: 1rem;">No hay estudiantes asignados a esta sección lectiva</p>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close color="warn">
        <mat-icon>close</mat-icon> Cerrar
      </button>
    </mat-dialog-actions>
  `,
  styles: [`.mat-dialog-content { max-height: 60vh; overflow: auto; }`]
})
export class EstudiantesSeccionDialogComponent {
  displayedColumns = ['identificacion', 'nombre', 'apellido' , 'nombre_division', 'correo', 'telefono'];
  constructor(
    public dialogRef: MatDialogRef<EstudiantesSeccionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}
}
