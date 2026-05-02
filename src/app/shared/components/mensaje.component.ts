import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-mensaje',
  standalone: true,
  imports: [CommonModule, MatDialogModule],
  template: `
    <div class="text-center p-4">
      <h2 [ngClass]="{'text-success': data.tipo, 'text-danger': !data.tipo}">
        {{ data.tipo ? 'Éxito' : 'Error' }}
      </h2>
      <p class="mt-3">{{ data.mensaje }}</p>
    </div>
  `
})
export class MensajeComponent {
  constructor(@Inject(MAT_DIALOG_DATA) public data: { mensaje: string, tipo: boolean }) {}
} 