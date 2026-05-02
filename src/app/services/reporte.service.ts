import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReporteService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/reporte';

  listar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-reporte`);
  }

  consultar(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/consultar-reporte/${id}`);
  }

  guardar(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-reporte`, payload);
  }

  actualizar(id: number, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-reporte/${id}`, payload);
  }
} 