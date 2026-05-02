import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { MateriaService } from '../../../services/materia.service';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-actualizar-materia',
  standalone: true,
  templateUrl: './actualizar-materia.component.html',
  styleUrls: ['./actualizar-materia.component.css'],
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule, RouterModule,
    MatFormFieldModule, MatInputModule, MatButtonModule, MatDatepickerModule, MatNativeDateModule,
  ]
})
export class ActualizarMateriaComponent implements OnInit {
  formulario: FormGroup;
  fecha: Date | null = null;
  idMateria: number = 0;

  constructor(
    private servicio: MateriaService,
    private router: Router,
    private route: ActivatedRoute,
    private dialog: MatDialog
  ) {
    this.formulario = new FormGroup({
      
      nombre: new FormControl('', Validators.required),
      detalle: new FormControl('', Validators.required),
      minimo_leccion: new FormControl('', [Validators.required]),
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.idMateria = +params['id'];
      this.servicio.consultar(this.idMateria).subscribe(materia => {
        this.formulario.patchValue({
        
          nombre: materia.nombre,
          detalle: materia.detalle,
          minimo_leccion: materia.minimo_leccion
        });
      });
    });
  }

  guardar(): void {
    if (this.formulario.valid) {
      const materia = {
       
        id_materia: this.idMateria,
        nombre: this.formulario.value.nombre,
        detalle: this.formulario.value.detalle,
        minimo_leccion: this.formulario.value.minimo_leccion,
        estado: '1'
      };
      this.servicio.actualizar(this.idMateria, materia).subscribe({
        next: () => {
          this.mostrarMensaje('Materia actualizada correctamente.', true);
          this.router.navigate(['/materia/listar']);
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