import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgIf } from '@angular/common';
import { ChatComponent } from './chat/chat.component';
import { AhorcadoComponent } from '../juegos/ahorcado/ahorcado.component';
import { MayorOMenorComponent } from '../juegos/mayor-o-menor/mayor-o-menor.component';
import { PreguntadosComponent } from '../juegos/preguntados/preguntados.component';
import { MemoriaNumerosComponent } from '../juegos/memoria-de-numeros/memoria-numeros.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    NgIf,
    ChatComponent,
    AhorcadoComponent,
    MayorOMenorComponent,
    PreguntadosComponent,
    MemoriaNumerosComponent,
  ],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent {
  usuario: any = null;
  isLoggedIn: boolean = false;
  juegoSeleccionado: number = 0;

  // Obtiene al usuario.
  constructor(private authService: AuthService, public router: Router) {
    this.authService.estaConectado().subscribe((loggedIn) => {
      this.isLoggedIn = loggedIn;
      if (loggedIn) {
        this.usuario = this.authService.obtenerUsuarioActual();
      }
    });
  }

  // Actualiza juegoSeleccionado con el número del juego que se haya seleccionado.
  seleccionarJuego(juego: number): void {
    this.juegoSeleccionado = juego;
  }

  // Cierra sesion y redirige a login.
  logout(): void {
    this.authService.cerrarSesion().then(() => {
      this.router.navigate(['/login']);
    });
  }
}
