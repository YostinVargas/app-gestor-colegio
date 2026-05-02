import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ProfesorService } from '../../../services/profesor.service';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-actualizar-profesor',
  standalone: true,
  templateUrl: './actualizar-profesor.component.html',
  styleUrls: ['./actualizar-profesor.component.css'],
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule, RouterModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule,
  ]
})
export class ActualizarProfesorComponent implements OnInit {
  formulario: FormGroup;
  fecha: Date | null = null;
  idprofesor: number = 0;

  constructor(
    private servicio: ProfesorService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) {
    this.formulario = new FormGroup({
      identificacion: new FormControl('', Validators.required),
      nombre: new FormControl('', Validators.required),
      apellidos: new FormControl('', Validators.required),
      correo: new FormControl('', [Validators.required, Validators.email]),
      telefono: new FormControl('', Validators.required),
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.idprofesor = +params['id'];
      this.servicio.consultar(this.idprofesor).subscribe(profesor => {
        this.formulario.patchValue({
          identificacion: profesor.identificacion,
          nombre: profesor.nombre,
          apellidos: profesor.apellido,
          correo: profesor.correo,
          telefono: profesor.telefono,
        });
      });
    });
  }

  guardar(): void {
    if (this.formulario.valid) {
      const profesor = {
        id_profesor: this.idprofesor,
        identificacion: this.formulario.value.identificacion,
        nombre: this.formulario.value.nombre,
        apellido: this.formulario.value.apellidos,
        correo: this.formulario.value.correo,
        telefono: this.formulario.value.telefono,
        estado: '1'
      };
      this.servicio.actualizar(this.idprofesor, profesor).subscribe({
        next: () => {
          this.mostrarMensaje('profesor actualizado correctamente.', true);
          this.router.navigate(['/profesor/listar']);
        },
        error: () => {
          this.mostrarMensaje('Error al actualizar el registro', false);
        }
      });
    } else {
      this.formulario.markAllAsTouched();
      this.formulario.markAsDirty();
    }
  }

  mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }
} 