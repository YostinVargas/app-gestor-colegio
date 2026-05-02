import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Grado } from '../models/grado.model';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GradoService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/grado';

    listar(): Observable<Grado[]> {
        return this.http.get<Grado[]>(`${this.baseUrl}/listar-grado`);
    }

}