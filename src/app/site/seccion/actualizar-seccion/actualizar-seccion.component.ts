import { Component, OnInit } from '@angular/core';
import { RouterModule, Router, ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SeccionService } from '../../../services/seccion.service';
import { Seccion } from '../../../models/seccion.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-actualizar-seccion',
  templateUrl: './actualizar-seccion.component.html',
  styleUrls: ['./actualizar-seccion.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule, MatSelectModule
  ]
})
export class ActualizarSeccionComponent implements OnInit {
  seccion: Partial<Seccion> = {
    id_grado: 0,
    id_numero_seccion: 0
  };
  idSeccion: string = '';

  constructor(
    private servicio: SeccionService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.idSeccion = this.route.snapshot.paramMap.get('id') || '';
    if (this.idSeccion) {
      this.cargarSeccion();
    }
  }

  cargarSeccion(): void {
    this.servicio.consultar(this.idSeccion).subscribe({
      next: (respuesta: Seccion) => {
        this.seccion = respuesta;
      },
      error: (error) => {
        console.error('Error cargando sección:', error);
      }
    });
  }

  actualizar(): void {
    if (this.validarFormulario()) {
      this.servicio.actualizar(Number(this.idSeccion), this.seccion).subscribe({
        next: (respuesta) => {
          this.router.navigate(['/seccion/listar']);
        },
        error: (error) => {
          console.error('Error actualizando sección:', error);
        }
      });
    }
  }

  private validarFormulario(): boolean {
    if (!this.seccion.id_grado || this.seccion.id_grado === 0) {
      alert('Por favor seleccione un grado');
      return false;
    }
    if (!this.seccion.id_numero_seccion || this.seccion.id_numero_seccion === 0) {
      alert('Por favor seleccione un número de sección');
      return false;
    }
    return true;
  }

  cancelar(): void {
    this.router.navigate(['/seccion/listar']);
  }
} 