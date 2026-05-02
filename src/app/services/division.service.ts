import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Division } from '../models/division.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DivisionService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/division';

  listar(): Observable<Division[]> {
    return this.http.get<Division[]>(`${this.baseUrl}/listar-division`);
  }
  
  consultar(id: string): Observable<Division> {
    return this.http.get<Division>(`${this.baseUrl}/consultar-division/${id}`);
  }

  crear(division: Partial<Division>): Observable<any> {
    return this.http.post(`${this.baseUrl}/guardar-division`, division);
  }

  actualizar(id: string, division: Partial<Division>): Observable<any> {
    return this.http.put(`${this.baseUrl}/actualizar-division/${id}`, division);
  }
} 