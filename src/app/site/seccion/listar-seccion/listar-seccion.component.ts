import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { SeccionesBasicasTreeComponent } from '../components/secciones-basicas-tree/secciones-basicas-tree.component';
import { SeccionesLectivasTreeComponent } from '../components/secciones-lectivas-tree/secciones-lectivas-tree.component';

@Component({
  selector: 'app-listar-seccion',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTabsModule,
    SeccionesBasicasTreeComponent,
    SeccionesLectivasTreeComponent
  ],
  template: `
    <div class="container mt-4">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Secciones</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-tab-group>
            <mat-tab label="Secciones Básicas">
              <app-secciones-basicas-tree></app-secciones-basicas-tree>
            </mat-tab>
            <mat-tab label="Secciones Lectivas">
              <app-secciones-lectivas-tree></app-secciones-lectivas-tree>
            </mat-tab>
          </mat-tab-group>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class ListarSeccionComponent {}
