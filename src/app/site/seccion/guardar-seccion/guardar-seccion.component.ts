import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SeccionService } from '../../../services/seccion.service';
import { Seccion } from '../../../models/seccion.model';
import { GradoService } from '../../../services/grado.service';
import { Grado } from '../../../models/grado.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-guardar-seccion',
  templateUrl: './guardar-seccion.component.html',
  styleUrls: ['./guardar-seccion.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule, MatSelectModule
  ]
})
export class GuardarSeccionComponent implements OnInit {
  seccion: Partial<Seccion> = {
    id_grado: 0,
    id_numero_seccion: 0
  };
  grados: Grado[] = [];
  numerosSeccion: any[] = [];


  constructor(
    private servicio: SeccionService,
    private router: Router,
    private gradoService: GradoService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.gradoService.listar().subscribe({
      next: (grados) => {
        this.grados = grados;
      },
      error: (error) => {
        console.error('Error cargando grados:', error);
      }
    });
    this.servicio.listarNumeroSeccion().subscribe({
      next: (numeros) => {
        this.numerosSeccion = numeros;
      },
      error: (error) => {
        console.error('Error cargando números de sección:', error);
      }
    });
  }

  guardar(): void {
    if (this.validarFormulario()) {
      this.servicio.crear(this.seccion).subscribe({
        next: (respuesta) => {
          this.mostrarMensaje('Sección guardada correctamente', true);
          this.router.navigate(['/seccion/listar']);
        },
        error: (error) => {
          this.mostrarMensaje('Error guardando sección:', false);
        }
      });
    }
  }

  private validarFormulario(): boolean {
    if (!this.seccion.id_grado || this.seccion.id_grado === 0) {
      this.mostrarMensaje('Por favor seleccione un grado', false);
      return false;
    }
    if (!this.seccion.id_numero_seccion || this.seccion.id_numero_seccion === 0) {
      this.mostrarMensaje('Por favor seleccione un número de sección', false);
      return false;
    }
    return true;
  }

  public mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }

  cancelar(): void {
    this.router.navigate(['/seccion/listar']);
  }
} 