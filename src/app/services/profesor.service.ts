import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Profesor } from '../models/profesor.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProfesorService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/profesor';

  listar(): Observable<Profesor[]> {
    return this.http.get<Profesor[]>(`${this.baseUrl}/listar-profesor`);
  }

  consultar(id: number): Observable<Profesor> {
    return this.http.get<Profesor>(`${this.baseUrl}/consultar-profesor/${id}`);
  }

  consultarPorMateria(id_materia: number): Observable<Profesor[]> { 
    return this.http.get<Profesor[]>(`${this.baseUrl}/consultar-profesor-por-materia/${id_materia}`);
  }

  crear(profesor: Partial<Profesor>): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-profesor`, profesor);
  }

  actualizar(id: number, profesor: Partial<Profesor>): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-profesor/${id}`, profesor);
  }

  asignarMateria(payload: { id_profesor: number, id_materia: number }): Observable<any> {
    return this.http.post(`${this.baseUrl}/asignar-materia`, payload);
  }
} 