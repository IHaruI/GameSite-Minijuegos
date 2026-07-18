import { Component, OnInit, AfterViewInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common'; // Importa CommonModule para usar directivas estructurales como *ngIf.
import { AuthService } from './services/auth.service'; // Importa el servicio de autenticación.
import { NavigationEnd } from '@angular/router';
import { Engine } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule], // RouterLink: Permite enlazar rutas en el HTML. || RouterOutlet: Actúa como un marcador de posición para cargar los componentes en función de la ruta activa.
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'], // Definen las rutas a los archivos de plantilla y estilos asociados con el componente.
})
export class AppComponent implements OnInit, AfterViewInit {
  titulo = 'TP_Labo_VI'; // Titulo de la aplicación.
  estaConectado: boolean = false; // Indica si el usuario está conectado (autenticado).
  rutaActual: string = ''; // Almacena la ruta activa en la que se encuentra el usuario.
  cargando: boolean = true; // Indica si la aplicación está esperando la verificación de autenticación.

  constructor(
    private servicioAutenticacion: AuthService,
    private router: Router,
  ) {
    // Suscripción para verificar la ruta actual.
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.rutaActual = event.url; // Actualiza la ruta solo después de la navegación.
      }
    });
  }

  // Método que se ejecuta al inicializar el componente.
  ngOnInit() {
    // Espera hasta que Firebase confirme el estado de autenticación.
    this.servicioAutenticacion.usuarioCargado.then((autenticado) => {
      this.cargando = false; // Finaliza la carga.
      this.estaConectado = autenticado; // Actualiza el estado de autenticación.
    });
  }

  // Método para verificar si el usuario está en la ruta de login.
  esRutaLogin(): boolean {
    return this.rutaActual === '/login' || this.rutaActual === '/signup';
  }

  async ngAfterViewInit() {
    const { tsParticles } = await import('@tsparticles/engine');

    await loadSlim(tsParticles);

    await tsParticles.load({
      id: 'particles',

      options: {
        background: {
          color: {
            value: 'transparent',
          },
        },

        particles: {
          number: {
            value: 60,
          },

          color: {
            value: ['#3b82f6', '#8b5cf6', '#22c55e'],
          },

          links: {
            enable: true,
            distance: 150,
            opacity: 0.15,
            color: '#60a5fa',
          },

          move: {
            enable: true,
            speed: 1,
          },

          opacity: {
            value: 0.35,
          },

          size: {
            value: {
              min: 2,
              max: 5,
            },
          },
        },

        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: 'grab',
            },
          },

          modes: {
            grab: {
              distance: 180,
            },
          },
        },
      },
    });
  }
}
