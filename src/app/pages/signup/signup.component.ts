import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
})
export class SignupComponent {
  correoElectronico: string = '';
  contrasena: string = '';
  nombreUsuario: string = '';
  mensajeError: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  registrar() {
    if (!this.correoElectronico || !this.contrasena || !this.nombreUsuario) {
      this.mensajeError = 'Por favor, complete todos los campos.';
      return;
    }

    this.authService
      .registrar(this.correoElectronico, this.contrasena, this.nombreUsuario)
      .then(() => {
        this.router.navigate(['/home']); // Redirigir al home después del registro exitoso
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          this.mensajeError =
            'Este correo ya está registrado. Intenta con otro.';
        } else {
          this.mensajeError = error.message; // Mostrar mensaje de error si el registro falla
        }
      });
  }

  redirigirALogin() {
    this.router.navigate(['/login']);
  }
}
