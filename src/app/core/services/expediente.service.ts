import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Expediente, ExpedienteResumen } from '../../common/models';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class ExpedienteService {
  private apiUrl =  environment.baseUrl + '/expedientes';

  constructor(private http: HttpClient) {}

  getExpedientes(): Observable<Expediente[]> {
    return this.http.get<Expediente[]>(this.apiUrl);
  }

  getExpediente(id: number): Observable<Expediente> {
    return this.http.get<Expediente>(`${this.apiUrl}/${id}`);
  }

  getResumen(id: number): Observable<ExpedienteResumen> {
    return this.http.get<ExpedienteResumen>(`${this.apiUrl}/${id}/resumen`);
  }
}
