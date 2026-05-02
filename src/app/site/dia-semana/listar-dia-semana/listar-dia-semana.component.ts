import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DiaSemanaService } from '../../../services/dia-semana.service';
import { DiaSemana } from '../../../models/dia-semana.model';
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
  selector: 'app-listar-dia-semana',
  templateUrl: './listar-dia-semana.component.html',
  styleUrls: ['./listar-dia-semana.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatIconModule, MatCardModule, MatSortModule
  ]
})
export class ListarDiaSemanaComponent implements OnInit {
  datos: DiaSemana[] = [];
  filtro: string = '';
  displayedColumns: string[] = ['id_dia_semana', 'nombre'];
  dataSource = new MatTableDataSource<DiaSemana>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private servicio: DiaSemanaService) {}

  ngOnInit(): void {
    this.cargarTabla();
  }

  cargarTabla(): void {
    this.servicio.listar().subscribe({
      next: (respuesta: DiaSemana[]) => {
        this.datos = respuesta;
        this.dataSource = new MatTableDataSource(this.datos);
        this.dataSource.paginator = this.paginator;
      },
      error: (error) => {
        console.error('Error cargando días de la semana:', error);
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
} 