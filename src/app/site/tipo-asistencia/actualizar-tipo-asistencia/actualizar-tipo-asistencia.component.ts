import { Component, OnInit } from '@angular/core';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoAsistenciaService } from '../../../services/tipo-asistencia.service';
import { TipoAsistencia } from '../../../models/tipo-asistencia.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-actualizar-tipo-asistencia',
  templateUrl: './actualizar-tipo-asistencia.component.html',
  styleUrls: ['./actualizar-tipo-asistencia.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule
  ]
})
export class ActualizarTipoAsistenciaComponent implements OnInit {
  tipoAsistencia: Partial<TipoAsistencia> = {
    nombre: ''
  };
  idTipoAsistencia: string = '';

  constructor(
    private servicio: TipoAsistenciaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.idTipoAsistencia = this.route.snapshot.paramMap.get('id') || '';
    if (this.idTipoAsistencia) {
      this.cargarTipoAsistencia();
    }
  }

  cargarTipoAsistencia(): void {
    // TODO: Implementar carga de datos cuando esté disponible el endpoint
    alert('Funcionalidad de carga no implementada - Endpoint no disponible');
  }

  actualizar(): void {
    // TODO: Implementar lógica de actualización cuando esté disponible el endpoint
    alert('Funcionalidad de actualización no implementada - Endpoint no disponible');
  }

  cancelar(): void {
    this.router.navigate(['/tipo-asistencia/listar']);
  }
} 