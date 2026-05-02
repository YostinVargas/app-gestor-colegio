import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dialogo-seleccionar-profesor',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatListModule, MatInputModule, FormsModule],
  template: `
    <h2 mat-dialog-title>Seleccionar Profesor</h2>
    <mat-dialog-content>
      <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 1rem;">
        <mat-label>Buscar profesor</mat-label>
        <input matInput [(ngModel)]="filtro" placeholder="Nombre o apellido" (keyup)="aplicarFiltro()">
      </mat-form-field>
      <mat-selection-list>
        <mat-list-option *ngFor="let profesor of profesoresFiltrados" [value]="profesor" (click)="seleccionarProfesor(profesor)">
          {{ profesor.nombre_completo || profesor.nombre + ' ' + profesor.apellido }}
        </mat-list-option>
      </mat-selection-list>
      <div *ngIf="profesoresFiltrados.length === 0" style="margin-top:1rem; color: #888; text-align:center;">No hay profesores para mostrar.</div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancelar</button>
    </mat-dialog-actions>
  `
})
export class DialogoSeleccionarProfesorComponent {
  filtro: string = '';
  profesoresFiltrados: any[] = [];
  constructor(
    public dialogRef: MatDialogRef<DialogoSeleccionarProfesorComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.profesoresFiltrados = data.profesores || [];
  }
  aplicarFiltro() {
    const f = this.filtro.trim().toLowerCase();
    this.profesoresFiltrados = (this.data.profesores || []).filter((p: any) =>
      (p.nombre_completo || (p.nombre + ' ' + p.apellido)).toLowerCase().includes(f)
    );
  }
  seleccionarProfesor(profesor: any) {
    this.dialogRef.close(profesor);
  }
  onCancel() {
    this.dialogRef.close();
  }
}
