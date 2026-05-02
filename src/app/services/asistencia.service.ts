import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AsistenciaService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/asistencia';

  consultarAsistencia(id_reporte: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/consultar-asistencia/${id_reporte}`);
  }

  actualizarAsistencia(id_asistencia: number, payload: { id_tipo_asistencia: number }): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-asistencia/${id_asistencia}`, payload);
  }

  guardarAsistencias(payload: any[]): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-asistencias`, payload);
  }
} 