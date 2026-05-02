import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class LeccionService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/leccion';

  listar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-leccion`);
  }

  listarPorProfesor(id_profesor: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-leccion-por-profesor/${id_profesor}`);
  }

  consultar(id_leccion: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/consultar-leccion/${id_leccion}`);
  }

  actualizar(id_leccion: number, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-leccion/${id_leccion}`, payload);
  }
} 