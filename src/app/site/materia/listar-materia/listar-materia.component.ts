import { DialogoSeleccionarProfesorComponent } from '../dialogs/dialogo-seleccionar-profesor.component';
import { MatDialog } from '@angular/material/dialog';
import { ProfesorService } from '../../../services/profesor.service';
import { Component as DialogComponent, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MateriaService } from '../../../services/materia.service';
import { Materia } from '../../../models/materia.model';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { DialogoListarProfesorPorMateriaComponent } from '../dialogs/dialogo-listar-profesor-por-materia.component';

@Component({
  selector: 'app-listar-materia',
  templateUrl: './listar-materia.component.html',
  styleUrls: ['./listar-materia.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
  MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule, MatSortModule,
  ]
})
export class ListarMateriaComponent implements OnInit {
  datos: Materia[] = [];
  filtro: string = '';
  displayedColumns: string[] = ['id_materia', 'nombre', 'detalle', 'estado', 'acciones'];
  dataSource = new MatTableDataSource<Materia>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private servicio: MateriaService,
    private profesorService: ProfesorService,
    private dialog: MatDialog
  ) {}
  abrirDialogoAsignarProfesor(materia: Materia) {
    this.profesorService.listar().subscribe(profesores => {
      const dialogRef = this.dialog.open(DialogoSeleccionarProfesorComponent, {
        width: '400px',
        data: { profesores }
      });
      dialogRef.afterClosed().subscribe((profesorSeleccionado: any) => {
        if (profesorSeleccionado && profesorSeleccionado.id_profesor) {
          this.profesorService.asignarMateria({
            id_profesor: profesorSeleccionado.id_profesor,
            id_materia: materia.id_materia
          }).subscribe({
            next: () => alert('Profesor asignado correctamente'),
            error: () => alert('Error al asignar profesor')
          });
        }
      });
    });

  }

  abrirDialogoListarProfesorPorMateria(materia: Materia) {
    this.profesorService.consultarPorMateria(materia.id_materia).subscribe(profesores => {
    this.dialog.open(DialogoListarProfesorPorMateriaComponent, {
      width: '600px',
      data: { materia, profesores }
    });
    });
  }

  ngOnInit(): void {
    this.cargarTabla();
  }

  cargarTabla(): void {
    this.servicio.listar().subscribe({
      next: (respuesta: Materia[]) => {
        this.datos = respuesta;
        this.dataSource = new MatTableDataSource(this.datos);
        this.dataSource.paginator = this.paginator;
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
} 