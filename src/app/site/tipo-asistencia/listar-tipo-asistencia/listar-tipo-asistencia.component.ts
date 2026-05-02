import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TipoAsistenciaService } from '../../../services/tipo-asistencia.service';
import { TipoAsistencia } from '../../../models/tipo-asistencia.model';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-listar-tipo-asistencia',
  templateUrl: './listar-tipo-asistencia.component.html',
  styleUrls: ['./listar-tipo-asistencia.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule, MatSortModule
  ]
})
export class ListarTipoAsistenciaComponent implements OnInit {
  datos: TipoAsistencia[] = [];
  filtro: string = '';
  displayedColumns: string[] = ['id_tipo_asistencia', 'nombre'];
  dataSource = new MatTableDataSource<TipoAsistencia>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private servicio: TipoAsistenciaService) {}

  ngOnInit(): void {
    this.cargarTabla();
  }

  cargarTabla(): void {
    this.servicio.listar().subscribe({
      next: (respuesta: TipoAsistencia[]) => {
        this.datos = respuesta;
        this.dataSource = new MatTableDataSource(this.datos);
        this.dataSource.paginator = this.paginator;
      },
      error: (error) => {
        console.error('Error cargando tipos de asistencia:', error);
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
} 