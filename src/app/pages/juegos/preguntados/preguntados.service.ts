import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, map } from 'rxjs';

export interface Pregunta {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
}

@Injectable({
  providedIn: 'root',
})
export class PreguntadosService {
  private apiUrl = 'https://opentdb.com/api.php?amount=10&type=multiple';

  constructor(private http: HttpClient) {}

  getPreguntas(): Observable<{ results: Pregunta[] }> {
    return this.http.get<{ results: Pregunta[] }>(this.apiUrl);
  }

  traducirTexto(texto: string): Observable<string> {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
      texto,
    )}&langpair=en|es`;

    return this.http
      .get<any>(url)
      .pipe(map((resp) => resp.responseData.translatedText));
  }

  traducirOpciones(opciones: string[]): Observable<string[]> {
    return forkJoin(opciones.map((op) => this.traducirTexto(op)));
  }
}
