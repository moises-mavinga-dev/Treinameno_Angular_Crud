import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environment';
import { Pacote, PacoteCreacaoDto, PacoteUpdateDto } from '../models/Pacote.model';

@Injectable({
  providedIn: 'root'
})
export class PacoteService {
  private apiUrl = `${environment.apiUrl}/api/Pacote`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Pacote[]> {
    return this.http.get<Pacote[]>(this.apiUrl);
  }

  getById(id: string): Observable<Pacote> { // Mudado de number para string
    return this.http.get<Pacote>(`${this.apiUrl}/${id}`);
  }

  create(pacote: PacoteCreacaoDto): Observable<Pacote> {
    return this.http.post<Pacote>(this.apiUrl, pacote);
  }

  update(id: string, pacote: PacoteUpdateDto): Observable<Pacote> { // Mudado de number para string
    return this.http.put<Pacote>(`${this.apiUrl}/${id}`, pacote);
  }

  delete(id: string): Observable<void> { // Mudado de number para string
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}