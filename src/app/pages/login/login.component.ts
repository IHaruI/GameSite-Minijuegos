import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Auth, signInWithEmailAndPassword } from '@angular/fire/auth';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  correoElectronico: string = '';
  contrasena: string = '';
  mensajeError: string = '';

  constructor(private auth: Auth, private router: Router) {}

  iniciarSesion() {
    // Verifica si los campos están vacíos
    if (!this.correoElectronico || !this.contrasena) {
      this.mensajeError = 'Por favor, complete todos los campos.';
      return;
    }

    // Autenticación con Firebase
    signInWithEmailAndPassword(
      this.auth,
      this.correoElectronico,
      this.contrasena
    )
      .then((userCredential) => {
        // Inicio de Sesion exitoso
        console.log('Usuario autenticado:', userCredential.user);
        this.mensajeError = ''; // Limpia mensaje de error en caso de éxito.
        this.router.navigate(['/home'], {
          queryParams: { username: userCredential.user.displayName },
        }); // Redirigir a home con nombre de usuario.
      })
      .catch((error) => {
        // Error en la autenticación
        console.error('Error de autenticación:', error.message);
        this.mensajeError =
          'Usuario o contraseña incorrectos. Intente nuevamente.';
      });
  }

  // Botones de acceso rápido
  accesoRapido(correo: string, contrasena: string) {
    this.correoElectronico = correo;
    this.contrasena = contrasena;
    this.iniciarSesion();
  }

  // Redirigir a la página de registro.
  redirigirARegistro() {
    this.router.navigate(['/signup']);
  }
}
