import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReporteService } from '../../../services/reporte.service';
import { AsistenciaService } from '../../../services/asistencia.service';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { DetalleReporteDialogComponent } from './detalle-reporte-dialog.component';

@Component({
  selector: 'app-listar-reporte',
  templateUrl: './listar-reporte.component.html',
  styleUrls: ['./listar-reporte.component.css'],
  standalone: true,
  imports: [
    RouterModule, CommonModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatFormFieldModule, MatInputModule, 
    MatButtonModule, MatIconModule, MatCardModule, MatSortModule, MatSelectModule,
    MatDatepickerModule, MatNativeDateModule, MatDialogModule
  ]
})
export class ListarReporteComponent implements OnInit {
  datos: any[] = [];
  filtro: string = '';
  displayedColumns: string[] = ['id_reporte', 'fecha', 'leccion', 'materia', 'profesor', 'seccion', 'acciones'];
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  // Filtros adicionales
  filtroFecha: string = '';
  filtroMateria: string = '';
  filtroProfesor: string = '';

  constructor(
    private servicio: ReporteService,
    private asistenciaService: AsistenciaService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.cargarTabla();
  }

  cargarTabla(): void {
    this.servicio.listar().subscribe({
      next: (respuesta: any[]) => {
        // Agrupar por id_reporte para evitar duplicados en la tabla principal
        const reportesUnicos = this.agruparReportesPorId(respuesta);
        this.datos = respuesta; // Mantener todos los datos para el detalle
        this.dataSource = new MatTableDataSource(reportesUnicos);
        this.dataSource.paginator = this.paginator;
      },
      error: (error) => {
        console.error('Error cargando reportes:', error);
      }
    });
  }

  private agruparReportesPorId(reportes: any[]): any[] {
    const reportesUnicos = new Map();
    
    reportes.forEach(reporte => {
      if (!reportesUnicos.has(reporte.id_reporte)) {
        reportesUnicos.set(reporte.id_reporte, reporte);
      }
    });
    
    return Array.from(reportesUnicos.values());
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  aplicarFiltros(): void {
    // Aplicar filtros personalizados
    this.dataSource.filterPredicate = (data: any, filter: string) => {
      const fechaMatch = !this.filtroFecha || data.fecha?.includes(this.filtroFecha);
      const materiaMatch = !this.filtroMateria || data.materia?.toLowerCase().includes(this.filtroMateria.toLowerCase());
      const profesorMatch = !this.filtroProfesor || data.profesor?.toLowerCase().includes(this.filtroProfesor.toLowerCase());
      
      return fechaMatch && materiaMatch && profesorMatch;
    };
    
    this.dataSource.filter = 'trigger';
  }

  limpiarFiltros(): void {
    this.filtroFecha = '';
    this.filtroMateria = '';
    this.filtroProfesor = '';
    this.dataSource.filter = '';
  }

  eliminarReporte(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar este reporte?')) {
      // Aquí iría la lógica para eliminar el reporte
    }
  }

  verDetalleReporte(id: number): void {
    // Buscar el reporte en los datos actuales
    const reporte = this.datos.find(r => r.id_reporte === id);
    if (reporte) {
      // Consumir asistencias de estudiantes para el reporte
      this.asistenciaService.consultarAsistencia(id).subscribe({
        next: (asistencias) => {
          this.dialog.open(DetalleReporteDialogComponent, {
            width: '1000px',
            maxHeight: '90vh',
            data: {
              reporte: reporte,
              detalles: asistencias
            }
          });
        },
        error: (error) => {
          console.error('Error obteniendo asistencias:', error);
          // Fallback: mostrar solo el reporte
          this.dialog.open(DetalleReporteDialogComponent, {
            width: '1000px',
            maxHeight: '90vh',
            data: {
              reporte: reporte,
              detalles: []
            }
          });
        }
      });
    }
  }
} 