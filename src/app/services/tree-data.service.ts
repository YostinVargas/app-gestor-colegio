import { Injectable } from '@angular/core';
import { FlatTreeControl } from '@angular/cdk/tree';
import { MatTreeFlattener, MatTreeFlatDataSource } from '@angular/material/tree';

@Injectable({
  providedIn: 'root'
})
export class TreeDataService {
  
  private transformer = (node: any, level: number) => ({
    ...node,
    level,
    expandable: !!node.children
  });

  createTreeControl() {
    return new FlatTreeControl<any>(
      node => node.level,
      node => node.expandable
    );
  }

  createTreeFlattener() {
    return new MatTreeFlattener(
      this.transformer,
      node => node.level,
      node => node.expandable,
      node => node.children
    );
  }

  createDataSource(treeControl: FlatTreeControl<any>, treeFlattener: MatTreeFlattener<any, any>) {
    return new MatTreeFlatDataSource(treeControl, treeFlattener);
  }

  buildSeccionesBasicasTree(secciones: any[]): any[] {
    const grupos: { [grado: string]: any[] } = {};
    for (const s of secciones) {
      if (!grupos[s.grado]) grupos[s.grado] = [];
      grupos[s.grado].push(s);
    }
    return Object.keys(grupos).sort().map(grado => ({
      name: grado,
      children: grupos[grado].sort((a, b) => a.seccion.localeCompare(b.seccion))
    }));
  }

  buildSeccionesLectivasTree(secciones: any[]): any[] {
    const grupos: { [anio: string]: any[] } = {};
    for (const s of secciones) {
      if (!grupos[s.anio]) grupos[s.anio] = [];
      grupos[s.anio].push(s);
    }
    return Object.keys(grupos).sort((a, b) => Number(b) - Number(a)).map(anio => ({
      name: anio,
      children: grupos[anio].sort((a, b) => (a.nombre_seccion || '').localeCompare(b.nombre_seccion || ''))
    }));
  }
}
