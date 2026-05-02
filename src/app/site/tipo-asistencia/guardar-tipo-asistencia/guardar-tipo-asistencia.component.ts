import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoAsistenciaService } from '../../../services/tipo-asistencia.service';
import { TipoAsistencia } from '../../../models/tipo-asistencia.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-guardar-tipo-asistencia',
  templateUrl: './guardar-tipo-asistencia.component.html',
  styleUrls: ['./guardar-tipo-asistencia.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule
  ]
})
export class GuardarTipoAsistenciaComponent implements OnInit {
  tipoAsistencia: Partial<TipoAsistencia> = {
    nombre: ''
  };

  constructor(
    private servicio: TipoAsistenciaService,
    private router: Router,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {}

  guardar(): void {
    // TODO: Implementar lógica de guardado cuando esté disponible el endpoint
    this.mostrarMensaje('Funcionalidad de guardado no implementada - Endpoint no disponible', false);
  }

  cancelar(): void {
    this.router.navigate(['/tipo-asistencia/listar']);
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