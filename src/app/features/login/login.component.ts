import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { UsuarioService } from '../../core/services/usuario.service';
import { LucideAngularModule, LogIn } from 'lucide-angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  readonly LogInIcon = LogIn;

  private usuarioService = inject(UsuarioService);
  private router = inject(Router);

  login() {
    this.usuarioService.getMockUser().subscribe((user) => {
      localStorage.setItem('user', JSON.stringify(user));
      this.router.navigate(['/expediente/1']);
    });
  }
}
