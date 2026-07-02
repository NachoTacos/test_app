import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Rol {
  idRol: number;
  nombreRol: string;
}

export interface Usuario {
  idUsuario: number;
  nombre: string;
  idRol: number;
  rol: Rol;
}

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private apiUrl = 'https://localhost:7194/api/usuarios'; 

  constructor(private http: HttpClient) { }

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }

  asignarRol(usuarioId: number, nuevoRolId: number, solicitanteId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/asignar-rol`, {
      usuarioId,
      nuevoRolId,
      solicitanteId
    });
  }
}