import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CargaArchivo } from '../../common/models';
import { environment } from '../../../environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class ArchivoService {
  private apiUrl =  environment.baseUrl + '/expedientes';

  constructor(private http: HttpClient) {}

  uploadFiles(expedienteId: number, titulo: string, descripcion: string, usuarioId: number, files: File[]): Observable<CargaArchivo> {
    const formData = new FormData();
    formData.append('titulo', titulo);
    formData.append('descripcion', descripcion);
    formData.append('usuarioId', usuarioId.toString());
    
    files.forEach(file => {
      formData.append('files', file, file.name);
    });

    return this.http.post<CargaArchivo>(`${this.apiUrl}/${expedienteId}/cargas`, formData);
  }

  getCargas(expedienteId: number): Observable<CargaArchivo[]> {
    return this.http.get<CargaArchivo[]>(`${this.apiUrl}/${expedienteId}/cargas`);
  }
}
