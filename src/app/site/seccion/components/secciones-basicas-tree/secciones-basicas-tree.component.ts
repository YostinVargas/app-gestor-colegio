import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MatExpansionModule } from '@angular/material/expansion';
import { SeccionService } from '../../../../services/seccion.service';
import { SeccionBasica } from '../../../../models/seccion.model';

interface GrupoSeccionesPorGrado {
  grado: string;
  secciones: SeccionBasica[];
}
  
@Component({
  selector: 'app-secciones-basicas-tree',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    RouterModule,
    MatExpansionModule
  ],
  templateUrl: './secciones-basicas-tree.component.html',
  styleUrls: ['./secciones-basicas-tree.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SeccionesBasicasTreeComponent implements OnInit {
  seccionesBasicas: SeccionBasica[] = [];
  grupos: GrupoSeccionesPorGrado[] = [];

  constructor(
    private seccionService: SeccionService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.cargarSecciones();
  }

  trackByGrado = (_: number, g: GrupoSeccionesPorGrado) => g.grado;
  trackBySeccion = (_: number, s: SeccionBasica) => s.id_seccion;

  private agruparPorGrado(secciones: SeccionBasica[]): GrupoSeccionesPorGrado[] {
    const mapGrado: Record<string, SeccionBasica[]> = {};
    for (const s of secciones) {
      if (!mapGrado[s.grado]) mapGrado[s.grado] = [];
      mapGrado[s.grado].push(s);
    }
    const gradoToNumber = (g: string) => parseInt(g, 10) || 0;
    return Object.keys(mapGrado)
      .sort((a, b) => gradoToNumber(a) - gradoToNumber(b))
      .map(grado => ({
        grado,
        secciones: mapGrado[grado].sort((a, b) => (a.seccion || '').localeCompare(b.seccion || ''))
      }));
  }

  cargarSecciones() {
    this.seccionService.listar().subscribe({
      next: (secciones: SeccionBasica[]) => {
        this.seccionesBasicas = secciones;
        this.grupos = this.agruparPorGrado(secciones);
      },
      error: () => this.mostrarMensaje('Error cargando secciones básicas:', false)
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
} 