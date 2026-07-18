import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ahorcado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ahorcado.component.html',
  styleUrls: ['./ahorcado.component.css'],
})
export class AhorcadoComponent {
  alfabeto: string[] = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  // Lista de palabras para adivinar
  palabras: string[] = [
    'ANGULAR',
    'JAVA',
    'REACT',
    'JAVASCRIPT',
    'HTML',
    'CSS',
    'NODEJS',
    'TYPESCRIPT',
  ];

  palabraPorAdivinar: string = ''; // La palabra que se debe adivinar
  palabraMostrada: string[] = []; // Contiene las letras que se han adivinado hasta el momento.
  intentos: number = 6; // El número de intentos que el jugador tiene antes de perder.
  puntuacion: number = 0; // La puntuación del jugador
  letrasIncorrectas: string[] = []; // Letras incorrectas elegidas por el jugador
  juegoTerminado: boolean = false; // Indica si el juego ha terminado.
  mensajeDelJuego: string = ''; // Mensaje de victoria o derrota
  haPerdido: boolean = false; // Indicador de si el jugador ha perdido

  constructor() {
    this.reiniciarJuego();
  }

  // Se ejecuta cuando el jugador selecciona una letra.
  adivinarLetra(letra: string): void {
    if (this.palabraPorAdivinar.includes(letra)) {
      this.palabraPorAdivinar.split('').forEach((caracter, indice) => {
        if (caracter === letra) {
          this.palabraMostrada[indice] = letra;
        }
      });
    } else {
      this.intentos--;
      this.letrasIncorrectas.push(letra); // Añadir letra incorrecta a la lista
    }

    // Comprobar si el jugador ha ganado.
    if (this.palabraMostrada.join('') === this.palabraPorAdivinar) {
      this.juegoTerminado = true;
      this.mensajeDelJuego =
        '¡Ganaste! La palabra era "' + this.palabraPorAdivinar + '"';
      this.puntuacion++; // Aumenta la puntuación al ganar
      this.haPerdido = false; // No se reinicia la puntuación
    }

    // Comprobar si el jugador ha perdido.
    if (this.intentos === 0) {
      this.juegoTerminado = true;
      this.mensajeDelJuego =
        '¡Perdiste! La palabra era "' + this.palabraPorAdivinar + '"';
      this.haPerdido = true; // Indica que el jugador ha perdido
    }
  }

  // Reinicia el juego y selecciona una palabra aleatoriamente.
  reiniciarJuego(): void {
    if (this.haPerdido) {
      this.puntuacion = 0; // Reinicia la puntuación solo si perdió
    }

    this.palabraPorAdivinar =
      this.palabras[Math.floor(Math.random() * this.palabras.length)];
    this.palabraMostrada = this.palabraPorAdivinar.split('').map(() => '_');
    this.intentos = 6;
    this.letrasIncorrectas = [];
    this.juegoTerminado = false;
    this.mensajeDelJuego = ''; // Restablecer el mensaje
    this.haPerdido = false; // Reinicia el estado de pérdida
  }
}
