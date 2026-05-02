import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatExpansionModule } from '@angular/material/expansion';
import { SeccionService } from '../../../../services/seccion.service';
import { EstudianteService } from '../../../../services/estudiante.service';
import { SeccionLectiva } from '../../../../models/seccion.model';
import { map, switchMap } from 'rxjs/operators';

interface GrupoSeccionesPorAnio {
  anio: number;
  secciones: SeccionLectiva[];
}

@Component({
  selector: 'app-secciones-lectivas-tree',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    MatTooltipModule,
    MatExpansionModule
  ],
  templateUrl: './secciones-lectivas-tree.component.html',
  styleUrls: ['./secciones-lectivas-tree.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SeccionesLectivasTreeComponent implements OnInit {
  seccionesLectivas: SeccionLectiva[] = [];
  grupos: GrupoSeccionesPorAnio[] = [];

  constructor(
    private seccionService: SeccionService,
    private estudianteService: EstudianteService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.cargarSeccionesLectivas();
  }

  trackBySeccionLectiva = (_: number, s: SeccionLectiva) => s.id_seccion_lectiva;
  trackByGrupo = (_: number, g: GrupoSeccionesPorAnio) => g.anio;

  private agruparPorAnio(secciones: SeccionLectiva[]): GrupoSeccionesPorAnio[] {
    const mapAnio: Record<number, SeccionLectiva[]> = {};
    for (const s of secciones) {
      if (!mapAnio[s.anio]) mapAnio[s.anio] = [];
      mapAnio[s.anio].push(s);
    }
    return Object.keys(mapAnio)
      .map(a => Number(a))
      .sort((a, b) => b - a)
      .map(anio => ({
        anio,
        secciones: mapAnio[anio].sort((a, b) => (a.nombre_seccion || '').localeCompare(b.nombre_seccion || ''))
      }));
  }

  cargarSeccionesLectivas() {
    this.seccionService.listarSeccionLectiva().subscribe({
      next: (secciones: SeccionLectiva[]) => {
        this.seccionesLectivas = secciones;
        this.grupos = this.agruparPorAnio(secciones);
      },
      error: () => this.mostrarMensaje('Error cargando secciones lectivas:', false)
    });
  }

  async mostrarEstudiantes(seccion: SeccionLectiva) {
    const { EstudiantesSeccionDialogComponent } = await import('../../dialogs/estudiantes-seccion-dialog/estudiantes-seccion-dialog.component');
    this.estudianteService.listarPorSeccionLectiva(seccion.id_seccion_lectiva).subscribe({
      next: (estudiantes: any[]) => {
        this.dialog.open(EstudiantesSeccionDialogComponent, {
          width: '1000px',
          maxWidth: '95vw',
          maxHeight: '90vh',
          data: { seccion, estudiantes }
        });
      },
      error: () => this.mostrarMensaje('Error cargando estudiantes:', false)
    });
  }

  async abrirDialogoAsignarEstudiantes(seccion: SeccionLectiva) {
    const { AsignarEstudiantesDialogComponent } = await import('../../dialogs/asignar-estudiantes-dialog/asignar-estudiantes-dialog.component');
    this.dialog.open(AsignarEstudiantesDialogComponent, {
      width: '700px',
      maxWidth: '95vw',
      data: { seccionLectiva: seccion }
    });
  }

  public mostrarMensaje(mensaje: string, tipo: boolean) {
    import('../../../../shared/components/mensaje.component').then(({ MensajeComponent }) => {
      this.dialog.open(MensajeComponent, {
        data: { mensaje, tipo },
        width: '350px'
      });
    });
  }

  abrirDialogoCrearSeccionLectiva() {
    import('../../dialogs/formulario-crear-seccion-lectiva-dialog/formulario-crear-seccion-lectiva-dialog.component').then(({ FormularioCrearSeccionLectivaDialogComponent }) => {
      const dialogRef = this.dialog.open(FormularioCrearSeccionLectivaDialogComponent, {
        width: '400px'
      });

      dialogRef.afterClosed().subscribe(result => {
        if (result?.anio) {
          this.seccionService
            .listar()
            .pipe(
              map((secciones) => secciones.map(s => s.id_seccion)),
              switchMap((ids: number[]) =>
                this.seccionService.guardarSeccionesLectivas({
                  anio: result.anio,
                  secciones: ids
                })
              )
            )
            .subscribe({
              next: () => {
                this.mostrarMensaje('Secciones lectivas creadas correctamente', true);
                this.cargarSeccionesLectivas();
              },
              error: () => this.mostrarMensaje('Error al crear secciones lectivas', false)
            });
        }
      });
    });
  }
} 