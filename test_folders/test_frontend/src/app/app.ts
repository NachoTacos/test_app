import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuariosService, Usuario } from './usuarios.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit {
  usuarios: Usuario[] = [];
  clientes: Usuario[] = []; // Lista filtrada para la vista de Agente
  
  usuarioLogueado: Usuario | null = null;
  usuarioLogueadoId: number = 0; // Controla el selector de sesión
  
  usuarioDestinoId: number = 0; // Controla qué usuario se va a editar
  nuevoRolId: number = 0;

  constructor(
    private usuariosService: UsuariosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.usuariosService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        
        // Filtrar inmediatamente los usuarios que tengan rol de Cliente
        this.clientes = data.filter(u => u.idRol === 2 || u.rol?.nombreRol === 'Cliente');
        
        // Mantener actualizada la sesión si se realiza un cambio de rol
        if (this.usuarioLogueado) {
          const actualizado = data.find(u => u.idUsuario === this.usuarioLogueado?.idUsuario);
          if (actualizado) this.usuarioLogueado = actualizado;
        }
        
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al obtener usuarios:', err)
    });
  }

  onUsuarioLogueadoChange() {
    const id = Number(this.usuarioLogueadoId);
    if (id === 0) {
      this.usuarioLogueado = null;
    } else {
      this.usuarioLogueado = this.usuarios.find(u => u.idUsuario === id) || null;
    }
    
    // Limpiar el estado de edición al cambiar de usuario logueado
    this.usuarioDestinoId = 0;
    this.nuevoRolId = 0;
    this.cdr.detectChanges();
  }

  seleccionarUsuarioParaEditar(usuario: Usuario) {
    this.usuarioDestinoId = usuario.idUsuario;
    this.nuevoRolId = usuario.idRol;
    this.cdr.detectChanges();
  }

  cambiarRol() {
    if (!this.usuarioLogueado || !this.usuarioDestinoId || !this.nuevoRolId) return;

    this.usuariosService.asignarRol(
      Number(this.usuarioDestinoId), 
      Number(this.nuevoRolId), 
      this.usuarioLogueado.idUsuario
    ).subscribe({
      next: (res: any) => {
        alert(res.mensaje);
        this.cargarUsuarios();
      },
      error: (err) => {
        alert('Error: ' + err.error.mensaje);
      }
    });
  }
}