import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Materia } from '../models/materia.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MateriaService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/materia';

  listar(): Observable<Materia[]> {
    return this.http.get<Materia[]>(`${this.baseUrl}/listar-materia`);
  }

  consultar(id: number): Observable<Materia> {
    return this.http.get<Materia>(`${this.baseUrl}/consultar-materia/${id}`);
  }

  crear(materia: Partial<Materia>): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-materia`, materia);
  }

  actualizar(id: number, materia: Partial<Materia>): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-materia/${id}`, materia);
  }
} 