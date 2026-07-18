import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PreguntadosService, Pregunta } from './preguntados.service';

@Component({
  selector: 'app-preguntados',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preguntados.component.html',
  styleUrls: ['./preguntados.component.css'],
})
export class PreguntadosComponent implements OnInit {
  preguntas: Pregunta[] = [];
  preguntaActual: Pregunta | null = null;
  opciones: string[] = [];
  resultado = '';
  indicePregunta = 0;
  cargando = true;

  constructor(private preguntadosService: PreguntadosService) {}

  ngOnInit(): void {
    this.obtenerPreguntas();
  }

  obtenerPreguntas(): void {
    this.cargando = true;

    this.preguntadosService.getPreguntas().subscribe({
      next: (data) => {
        this.preguntas = data.results;
        this.indicePregunta = 0;
        this.mostrarPregunta();
      },

      error: (err) => {
        console.error(err);
        this.cargando = false;
      },
    });
  }

  mostrarPregunta(): void {
    if (this.indicePregunta >= this.preguntas.length) {
      this.preguntaActual = null;
      this.cargando = false;
      return;
    }

    this.cargando = true;
    this.preguntaActual = this.preguntas[this.indicePregunta];

    const todasLasOpciones = [
      ...this.preguntaActual.incorrect_answers,
      this.preguntaActual.correct_answer,
    ];

    this.preguntadosService
      .traducirTexto(this.preguntaActual.question)
      .subscribe({
        next: (preguntaTraducida) => {
          this.preguntaActual!.question = preguntaTraducida;

          this.preguntadosService.traducirOpciones(todasLasOpciones).subscribe({
            next: (opcionesTraducidas) => {
              const correctaTraducida =
                opcionesTraducidas[
                  todasLasOpciones.indexOf(this.preguntaActual!.correct_answer)
                ];

              this.preguntaActual!.correct_answer = correctaTraducida;

              this.opciones = [...opcionesTraducidas].sort(
                () => Math.random() - 0.5,
              );

              this.resultado = '';
              this.cargando = false;
            },

            error: (err) => {
              console.error(err);
              this.cargando = false;
            },
          });
        },

        error: (err) => {
          console.error(err);
          this.cargando = false;
        },
      });
  }

  seleccionarRespuesta(opcion: string): void {
    if (!this.preguntaActual) return;

    if (opcion === this.preguntaActual.correct_answer) {
      this.resultado = '¡Correcto!';
    } else {
      this.resultado = 'Incorrecto';
    }

    setTimeout(() => {
      this.indicePregunta++;
      this.mostrarPregunta();
    }, 1800);
  }
}
