import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA, MatDialog  } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-formulario-crear-seccion-lectiva-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  template: `
    <h2 mat-dialog-title>Crear Sección Lectiva</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <mat-dialog-content>
        <mat-form-field appearance="outline" style="width: 100%;">
          <mat-label>Año</mat-label>
          <input matInput
                 formControlName="anio"
                 placeholder="Ej: 2025"
                 type="number"
                 min="2000"
                 max="2100">
          <mat-error *ngIf="form.get('anio')?.errors?.['required']">
            El año es requerido
          </mat-error>
          <mat-error *ngIf="form.get('anio')?.errors?.['min'] || form.get('anio')?.errors?.['max']">
            El año debe estar entre 2000 y 2100
          </mat-error>
        </mat-form-field>
      </mat-dialog-content>
      <mat-dialog-actions align="end">
        <button mat-button type="button" (click)="onCancel()">Cancelar</button>
        <button mat-raised-button 
                color="primary" 
                type="submit"
                [disabled]="!form.valid">
          Guardar
        </button>
      </mat-dialog-actions>
    </form>
  `
})
export class FormularioCrearSeccionLectivaDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<FormularioCrearSeccionLectivaDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private dialog: MatDialog
  ) {
    this.form = this.fb.group({
      anio: ['', [Validators.required, Validators.min(2000), Validators.max(2100)]]
    });
  }

  onSubmit() {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
      this.mostrarMensaje('Sección lectiva creada correctamente', true);
    } else {
      this.mostrarMensaje('Por favor complete todos los campos', false);
    } 
  }

  public mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }

  onCancel() {
    this.dialogRef.close();
  }
}
