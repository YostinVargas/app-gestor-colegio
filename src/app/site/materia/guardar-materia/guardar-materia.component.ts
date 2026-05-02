import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MateriaService } from '../../../services/materia.service';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-guardar-materia',
  standalone: true,
  templateUrl: './guardar-materia.component.html',
  styleUrls: ['./guardar-materia.component.css'],
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule, RouterModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule
  ]
})
export class GuardarmateriaComponent implements OnInit {
  formulario: FormGroup;
  fecha: Date | null = null;

  constructor(
    private servicio: MateriaService,
    private router: Router,
    private dialog: MatDialog
  ) {
    this.formulario = new FormGroup({
  
      nombre: new FormControl('', Validators.required),
      detalle: new FormControl('', Validators.required),
      minimo_leccion: new FormControl('', [Validators.required, Validators.min(2)])

    });
  }

  ngOnInit(): void {}

  guardar(): void {
    if (this.formulario.valid) {
      const materia = {
       
        nombre: this.formulario.value.nombre,
        detalle: this.formulario.value.detalle,
        minimo_leccion: this.formulario.value.minimo_leccion,
        estado: '1'
      };
      this.servicio.crear(materia).subscribe({
        next: () => {
          this.mostrarMensaje('materia guardada correctamente.', true);
          this.router.navigate(['/materia/listar']);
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

  mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }
} 