import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class DiaSemanaService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/dia-semana';

  listar(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-dia-semana`);
  }

} 