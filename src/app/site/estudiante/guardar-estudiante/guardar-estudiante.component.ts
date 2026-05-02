import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { EstudianteService } from '../../../services/estudiante.service';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-guardar-estudiante',
  standalone: true,
  templateUrl: './guardar-estudiante.component.html',
  styleUrls: ['./guardar-estudiante.component.css'],
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule, RouterModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule
  ]
})
export class GuardarEstudianteComponent implements OnInit {
  formulario: FormGroup;
  fecha: Date | null = null;

  constructor(
    private servicio: EstudianteService,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.formulario = new FormGroup({
      identificacion: new FormControl('', Validators.required),
      nombre: new FormControl('', Validators.required),
      apellido: new FormControl('', Validators.required),
      correo: new FormControl('', [Validators.required, Validators.email]),
      telefono: new FormControl('', Validators.required),
    });
  }

  ngOnInit(): void {}

  public guardar(): void {
    if (this.formulario.valid) {
      const estudiante = {
        identificacion: this.formulario.value.identificacion,
        nombre: this.formulario.value.nombre,
        apellido: this.formulario.value.apellido,
        correo: this.formulario.value.correo,
        telefono: this.formulario.value.telefono,
        estado: '1'
      };
      this.servicio.crear(estudiante).subscribe({
        next: () => {
          this.mostrarMensaje('Estudiante guardado correctamente.', true);
          this.router.navigate(['/estudiante/listar']);
        },
        error: () => {
          this.mostrarMensaje('Error al guardar el registro', false);
        }
      });
    } else {
      this.formulario.markAllAsTouched();
      this.formulario.markAsDirty();
    }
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