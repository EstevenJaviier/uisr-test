import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Usuario } from '../../common/models';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl =  environment.baseUrl + '/usuarios';

  constructor(private http: HttpClient) {}

  getMockUser(): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/mock`);
  }
}
