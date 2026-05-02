import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Estudiante } from '../models/estudiante.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root' })
export class EstudianteService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/estudiante';

  listar(): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(`${this.baseUrl}/listar-estudiante`);
  }

  listarPorSeccionLectiva(id_seccion_lectiva: number): Observable<Estudiante[]> {
    return this.http.get<Estudiante[]>(`${this.baseUrl}/listar-estudiante-por-seccion-lectiva/${id_seccion_lectiva}`);
  }

  consultar(id: number): Observable<Estudiante> {
    return this.http.get<Estudiante>(`${this.baseUrl}/consultar-estudiante/${id}`);
  }

  crear(estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-estudiante`, estudiante);
  }

  actualizar(id: number, estudiante: Partial<Estudiante>): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-estudiante/${id}`, estudiante);
  }

  asignarSeccion(payload: { id_estudiante: number, id_seccion_lectiva_division: number }): Observable<any> {
    return this.http.post(`${this.baseUrl}/asignar-seccion`, payload);
  }


} 