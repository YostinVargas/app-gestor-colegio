import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import { SeccionBasica, SeccionLectiva } from '../models/seccion.model';

@Injectable({ providedIn: 'root' })
export class SeccionService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/seccion';

  // Caches simples con shareReplay
  private cacheListarSeccion$?: Observable<SeccionBasica[]>;
  private cacheListarSeccionLectiva$?: Observable<SeccionLectiva[]>;

  listar(params?: { grado?: string }): Observable<SeccionBasica[]> {
    if (!params && this.cacheListarSeccion$) {
      return this.cacheListarSeccion$;
    }

    let httpParams = new HttpParams();
    if (params?.grado) {
      httpParams = httpParams.set('grado', params.grado);
    }

    const req$ = this.http
      .get<SeccionBasica[]>(`${this.baseUrl}/listar-seccion`, { params: httpParams })
      .pipe(
        shareReplay(1),
        catchError((err) => {
          console.error('Error listar seccion:', err);
          return of([] as SeccionBasica[]);
        })
      );

    if (!params) this.cacheListarSeccion$ = req$;
    return req$;
  }

  listarSeccionLectiva(anio?: number): Observable<SeccionLectiva[]> {
    if (!anio && this.cacheListarSeccionLectiva$) {
      return this.cacheListarSeccionLectiva$;
    }

    let httpParams = new HttpParams();
    if (anio) httpParams = httpParams.set('anio', anio);

    const req$ = this.http
      .get<SeccionLectiva[]>(`${this.baseUrl}/listar-seccion-lectiva`, { params: httpParams })
      .pipe(
        shareReplay(1),
        catchError((err) => {
          console.error('Error listar seccion lectiva:', err);
          return of([] as SeccionLectiva[]);
        })
      );

    if (!anio) this.cacheListarSeccionLectiva$ = req$;
    return req$;
  }

  listarNumeroSeccion(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-numero-seccion`);
  }

  consultar(id: string): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/consultar-seccion/${id}`);
  }

  consultarDivisionSeccionLectiva(id: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/consultar-divisiones-seccion-lectiva/${id}`);
  }
  
  crear(seccion: any): Observable<any> {
    this.invalidateCache();
    return this.http.post(`${this.baseUrl}/guardar-seccion`, seccion);
  }

  actualizar(id: number, seccion: any): Observable<any> {
    this.invalidateCache();
    return this.http.put(`${this.baseUrl}/actualizar-seccion/${id}`, seccion);
  }

  guardarSeccionesLectivas(payload: { anio: number; secciones: number[] }): Observable<any> {
    this.invalidateCache(['lectiva']);
    return this.http.post(`${this.baseUrl}/guardar-secciones-lectivas`, payload);
  }

  // Invalidación de caches
  invalidateCache(targets: Array<'basica' | 'lectiva'> = ['basica', 'lectiva']): void {
    if (targets.includes('basica')) this.cacheListarSeccion$ = undefined;
    if (targets.includes('lectiva')) this.cacheListarSeccionLectiva$ = undefined;
  }
} 