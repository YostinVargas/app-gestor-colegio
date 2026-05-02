import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class TipoAsistenciaService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/tipo-asistencia';

  listar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-tipo-asistencia`);
  }

  consultar(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/consultar-tipo-asistencia/${id}`);
  }

  guardar(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-tipo-asistencia`, payload);
  }

  actualizar(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-tipo-asistencia/${id}`, payload);
  }
} 