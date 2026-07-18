import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-memoria-numeros',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './memoria-numeros.component.html',
  styleUrls: ['./memoria-numeros.component.css'],
})
export class MemoriaNumerosComponent {
  secuencia: number[] = []; // Almacena la secuencia de números generada.
  mostrarSecuencia: boolean = false; // Controla si la secuencia debe mostrarse.
  tiempoMostrar: number = 2000; // Tiempo durante el cual se muestra la secuencia (2 segundos).
  aciertos: number = 0; // Contador de aciertos del jugador.
  jugadorInput: string = ''; // Almacena la secuencia que el jugador ingresa.
  mensaje: string = ''; // Mensaje que muestra el resultado de la verificación.
  bloquearGenerar: boolean = false; // Controla el estado del botón de generar secuencia.
  contador = 0;

  // Método para generar una secuencia de 5 números aleatorios (del 1 al 9).
  generarSecuencia(): void {
    this.secuencia = [];

    for (let i = 0; i < 5; i++) {
      this.secuencia.push(Math.floor(Math.random() * 9) + 1);
    }

    this.mostrarSecuencia = true;
    this.bloquearGenerar = true;
    this.mensaje = '';
    this.jugadorInput = '';
    this.contador = this.tiempoMostrar / 1000;

    const intervalo = setInterval(() => {
      this.contador--;

      if (this.contador <= 0) {
        clearInterval(intervalo);
      }
    }, 1000);

    setTimeout(() => {
      this.mostrarSecuencia = false;
    }, this.tiempoMostrar);
  }

  // Verifica si la secuencia ingresada por el jugador es correcta.
  verificarSecuencia(): void {
    if (this.jugadorInput === this.secuencia.join('')) {
      this.aciertos++;
      this.mensaje = '¡Correcto!';
    } else {
      this.mensaje = 'Incorrecto. Intenta de nuevo.';

      // Reiniciar aciertos después de 3 segundos si es incorrecto
      setTimeout(() => {
        this.aciertos = 0;
        this.mensaje = '';
      }, 3000);
    }

    this.jugadorInput = '';
    this.bloquearGenerar = false; // Habilitar el botón después de verificar.
  }
}
