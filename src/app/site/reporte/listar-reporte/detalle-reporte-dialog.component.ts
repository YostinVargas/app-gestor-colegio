import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { TipoAsistenciaService } from '../../../services/tipo-asistencia.service';
import { AsistenciaService } from '../../../services/asistencia.service';

@Component({
  selector: 'app-detalle-reporte-dialog',
  templateUrl: './detalle-reporte-dialog.component.html',
  styleUrls: ['./detalle-reporte-dialog.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTooltipModule,
    MatFormFieldModule,
    MatSelectModule,
    MatOptionModule
  ]
})
export class DetalleReporteDialogComponent implements OnInit {
  displayedColumns: string[] = ['identificacion','nombre_completo','tipo_asistencia','acciones'];
  tiposAsistencia: any[] = [];

  constructor(
    public dialogRef: MatDialogRef<DetalleReporteDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private tipoAsistenciaService: TipoAsistenciaService,
    private asistenciaService: AsistenciaService
  ) {}
  onTipoAsistenciaChange(detalle: any, nuevoTipo: string) {
    detalle.tipo_asistencia = nuevoTipo;
    detalle.cambioPendiente = true;
  }

  guardarCambioAsistencia(detalle: any) {
    const tipo = this.tiposAsistencia.find(t => t.nombre === detalle.tipo_asistencia);
    if (!tipo) {
      alert('Tipo de asistencia no válido');
      return;
    }
    this.asistenciaService.actualizarAsistencia(detalle.id_asistencia, { id_tipo_asistencia: tipo.id_tipo_asistencia }).subscribe({
      next: () => {
        detalle.cambioPendiente = false;
        alert('Asistencia actualizada correctamente');
      },
      error: () => {
        alert('Error al actualizar la asistencia');
      }
    });
  }

  ngOnInit(): void {
    this.cargarTiposAsistencia();
    
  }

  cargarTiposAsistencia(): void {
    this.tipoAsistenciaService.listar().subscribe(tipos => {
      this.tiposAsistencia = tipos;
    });
  }

  onClose(): void {
    this.dialogRef.close();
  }

  getTipoAsistenciaClass(tipoAsistencia: string): string {
    // Buscar el tipo de asistencia en la lista cargada del servicio
    const tipoEncontrado = this.tiposAsistencia.find(tipo => 
      tipo.nombre === tipoAsistencia || tipo.id_tipo_asistencia.toString() === tipoAsistencia
    );
    
    if (!tipoEncontrado) {
      return 'asistencia-otro';
    }
    
    const nombreTipo = tipoEncontrado.nombre?.toLowerCase();
    
    if (nombreTipo?.includes('presente') || nombreTipo?.includes('asistió')) {
      return 'asistencia-presente';
    } else if (nombreTipo?.includes('ausente') || nombreTipo?.includes('falta')) {
      return 'asistencia-ausente';
    } else if (nombreTipo?.includes('tardanza') || nombreTipo?.includes('tarde')) {
      return 'asistencia-tardanza';
    }
    
    return 'asistencia-otro';
  }
} 