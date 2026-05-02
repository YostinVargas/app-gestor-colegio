import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, shareReplay, catchError, of } from 'rxjs';
import { environment } from '../../environments/environment';
import { Horario, BloqueHorario, SeccionLectiva, HorarioCompleto } from '../models/horario.model';

@Injectable({ providedIn: 'root' })
export class HorarioService {
  private http = inject(HttpClient);
  private baseUrl = environment.apiBasePath + '/api/horario';
  
  // Cache para evitar llamadas repetidas
  private horariosCache = new Map<number, Observable<BloqueHorario[]>>();
  private seccionesCache = new BehaviorSubject<SeccionLectiva[]>([]);

  listar(): Observable<Horario[]> {
    return this.http.get<Horario[]>(`${this.baseUrl}/listar-horario`);
  }

  consultar(id: number): Observable<BloqueHorario[]> {
    // Verificar cache primero
    if (this.horariosCache.has(id)) {
      return this.horariosCache.get(id)!;
    }

    // Si no está en cache, hacer la llamada y guardar
    const request = this.http.get<BloqueHorario[]>(`${this.baseUrl}/consultar-horario/${id}`)
      .pipe(
        shareReplay(1),
        catchError(error => {
          console.error('Error consultando horario:', error);
          return of([]);
        })
      );
    
    this.horariosCache.set(id, request);
    return request;
  }

  consultarPorSeccionLectiva(id: number): Observable<BloqueHorario[]> {
    // Verificar cache primero
    if (this.horariosCache.has(id)) {
      return this.horariosCache.get(id)!;
    }

    // Si no está en cache, hacer la llamada y guardar
    const request = this.http.get<BloqueHorario[]>(`${this.baseUrl}/consultar-horario-por-seccion-lectiva/${id}`)
      .pipe(
        shareReplay(1),
        catchError(error => {
          console.error('Error consultando horario por sección:', error);
          return of([]);
        })
      );
    
    this.horariosCache.set(id, request);
    return request;
  }

  // Método optimizado que obtiene directamente el horario completo
  obtenerHorarioCompleto(seccion: SeccionLectiva): Observable<HorarioCompleto | null> {
    return new Observable(observer => {
      this.consultarPorSeccionLectiva(seccion.id_seccion_lectiva).subscribe({
        next: (bloques: BloqueHorario[]) => {
          if (!bloques || bloques.length === 0) {
            observer.next(null);
            observer.complete();
            return;
          }
          
          observer.next({
            seccion,
            bloques
          });
          observer.complete();
        },
        error: (error) => {
          console.error('Error obteniendo horario:', error);
          observer.next(null);
          observer.complete();
        }
      });
    });
  }

  guardar(payload: any): Observable<any> {
    // Limpiar cache al guardar
    this.limpiarCache();
    return this.http.post(`${this.baseUrl}/guardar-horario`, payload);
  }

  guardarLecciones(payload: any): Observable<any> {
    // Limpiar cache al guardar
    this.limpiarCache();
    return this.http.post(`${this.baseUrl}/guardar-lecciones-horario`, payload);
  }

  listarBloques(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/listar-bloque-horario`);
  }

  // Método para limpiar cache
  limpiarCache(): void {
    this.horariosCache.clear();
  }

  // Método para limpiar cache específico
  limpiarCacheSeccion(idSeccion: number): void {
    this.horariosCache.delete(idSeccion);
  }

  // Método para obtener secciones con cache
  obtenerSecciones(): Observable<SeccionLectiva[]> {
    return this.seccionesCache.asObservable();
  }

  // Método para actualizar cache de secciones
  actualizarSecciones(secciones: SeccionLectiva[]): void {
    this.seccionesCache.next(secciones);
  }
} 