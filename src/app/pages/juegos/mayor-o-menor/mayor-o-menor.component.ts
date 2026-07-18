import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Carta {
  valor: number;
  simbolo: string;
  palo: string;
}

@Component({
  selector: 'app-mayor-o-menor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mayor-o-menor.component.html',
  styleUrls: ['./mayor-o-menor.component.css'],
})
export class MayorOMenorComponent {
  puntuacion = 0;
  cartaActual!: Carta;
  juegoTerminado = false;
  mensajeResultado = '';
  private palos = ['♠', '♥', '♦', '♣'];

  constructor() {
    this.cartaActual = this.generarCarta();
  }

  generarCarta(): Carta {
    const valor = Math.floor(Math.random() * 13) + 1;

    return {
      valor: valor,
      simbolo: this.obtenerSimbolo(valor),
      palo: this.palos[Math.floor(Math.random() * this.palos.length)],
    };
  }

  obtenerSimbolo(valor: number): string {
    switch (valor) {
      case 1:
        return 'A';

      case 11:
        return 'J';

      case 12:
        return 'Q';

      case 13:
        return 'K';

      default:
        return valor.toString();
    }
  }

  adivinar(esMayor: boolean): void {
    if (this.juegoTerminado) {
      return;
    }

    const nuevaCarta = this.generarCarta();
    const gano =
      (esMayor && nuevaCarta.valor > this.cartaActual.valor) ||
      (!esMayor && nuevaCarta.valor < this.cartaActual.valor);

    if (gano) {
      this.puntuacion++;
      this.mensajeResultado = '¡Adivinaste correctamente!';
    } else {
      this.juegoTerminado = true;
      this.mensajeResultado = `¡Perdiste! Salió ${nuevaCarta.simbolo}${nuevaCarta.palo}. 
      Puntuación final: ${this.puntuacion}`;
    }

    this.cartaActual = nuevaCarta;
  }

  reiniciarJuego(): void {
    this.puntuacion = 0;
    this.cartaActual = this.generarCarta();
    this.juegoTerminado = false;
    this.mensajeResultado = '';
  }
}
