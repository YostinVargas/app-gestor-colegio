import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-error-horario-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <div class="error-dialog">
      <mat-icon style="font-size: 48px; color: #f44336; margin-bottom: 1rem;">error_outline</mat-icon>
      <h2 mat-dialog-title style="color: #f44336; margin: 0;">Error</h2>
      <mat-dialog-content>
        <p style="color: #666; margin: 1rem 0; text-align: center;">{{ data.mensaje }}</p>
      </mat-dialog-content>
      <mat-dialog-actions align="center">
        <button mat-raised-button color="warn" (click)="onClose()">
          <mat-icon>close</mat-icon> Cerrar
        </button>
      </mat-dialog-actions>
    </div>
  `,
  styles: [`
    .error-dialog {
      text-align: center;
      padding: 1rem;
    }
  `]
})
export class ErrorHorarioDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<ErrorHorarioDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { mensaje: string }
  ) {}

  onClose(): void {
    this.dialogRef.close();
  }
}
