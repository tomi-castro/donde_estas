import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Mascota, Foto } from '../features/models.model';

@Injectable({ providedIn: 'root' })
export class MascotaService {
  private apiUrl = 'api/mascotas';

  constructor(private http: HttpClient) {}
// filtrar observable por usuario
  getMascotasByUsuario(usuarioId: number): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.apiUrl).pipe(
      map(mascotas =>
        mascotas.filter(mascota => (mascota as Mascota & { usuarioId: number }).usuarioId === usuarioId)
      ),
      catchError(error => {
        console.error('Error fetching mascotas:', error);
        return throwError(() => error);
      })
    );
  }

  getMascota(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error('Error fetching mascota:', error);
        return throwError(() => error);
      })
    );
  }

  createMascota(mascota: Mascota): Observable<Mascota> {
    return this.http.post<Mascota>(this.apiUrl, mascota).pipe(
      catchError(error => {
        console.error('Error creating mascota:', error);
        return throwError(() => error);
      })
    );
  }

  updateMascota(mascota: Mascota): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.apiUrl}/${mascota.id}`, mascota).pipe(
      catchError(error => {
        console.error('Error updating mascota:', error);
        return throwError(() => error);
      })
    );
  }
}
