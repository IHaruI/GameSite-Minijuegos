import {
  Component,
  ViewChild,
  ElementRef,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import {
  Firestore,
  collectionData,
  addDoc,
  collection,
  Timestamp,
  query,
  orderBy,
} from '@angular/fire/firestore';
import { AuthService } from '../../../services/auth.service';
import { Observable, Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface MensajeChat {
  message: string;
  user: string;
  timestamp: Timestamp;
}

@Component({
  selector: 'app-chat',
  standalone: true,
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.css'],
  imports: [CommonModule, FormsModule],
})
export class ChatComponent implements AfterViewInit, OnDestroy {
  mensajes$: Observable<MensajeChat[]>;
  nuevoMensaje = '';
  usuarioActual: string | null = null;
  mostrarBotonBajar = false;
  private estabaAbajo = true;

  @ViewChild('messagesContainer')
  private messagesContainer!: ElementRef<HTMLDivElement>;
  private mensajesSubscription?: Subscription;

  constructor(
    private firestore: Firestore,
    private authService: AuthService,
  ) {
    this.authService.usuario$.subscribe((user) => {
      this.usuarioActual = user?.displayName ?? user?.email ?? null;
    });

    const mensajesColeccion = collection(this.firestore, 'messages');
    const consultaMensajes = query(mensajesColeccion, orderBy('timestamp'));

    this.mensajes$ = collectionData(consultaMensajes, {
      idField: 'id',
    }) as Observable<MensajeChat[]>;
  }

  ngAfterViewInit(): void {
    this.mensajesSubscription = this.mensajes$.subscribe(() => {
      setTimeout(() => {
        if (this.estabaAbajo) {
          this.scrollToBottom();
        } else {
          this.mostrarBotonBajar = true;
        }
      });
    });
  }

  ngOnDestroy(): void {
    this.mensajesSubscription?.unsubscribe();
  }

  private scrollToBottom(): void {
    if (!this.messagesContainer) return;

    const elemento = this.messagesContainer.nativeElement;

    elemento.scrollTo({
      top: elemento.scrollHeight,
      behavior: 'smooth',
    });
  }

  async enviarMensaje(): Promise<void> {
    const texto = this.nuevoMensaje.trim();

    if (!texto) return;

    const mensajesColeccion = collection(this.firestore, 'messages');

    await addDoc(mensajesColeccion, {
      message: texto,
      user: this.usuarioActual,
      timestamp: Timestamp.now(),
    });

    this.nuevoMensaje = '';
  }

  onScroll(): void {
    const elemento = this.messagesContainer.nativeElement;

    const distancia =
      elemento.scrollHeight - elemento.scrollTop - elemento.clientHeight;

    this.estabaAbajo = distancia < 50;

    this.mostrarBotonBajar = !this.estabaAbajo;
  }

  bajarAlFinal(): void {
    this.scrollToBottom();
    this.estabaAbajo = true;
    this.mostrarBotonBajar = false;
  }
}
