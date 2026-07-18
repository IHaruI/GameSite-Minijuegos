import { NgModule } from '@angular/core'; // Transforma la clase en un módulo de Angular.
import { BrowserModule } from '@angular/platform-browser'; // Proporciona las herramientas necesarias para que Angular pueda renderizar la aplicación en el navegador.
import { FormsModule } from '@angular/forms'; // Es necesario para trabajar con formularios.
import { provideHttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';

// Importa todos los componentes standalone
import { LoginComponent } from './pages/login/login.component';
import { SignupComponent } from './pages/signup/signup.component';
import { HomeComponent } from './pages/home/home.component';
import { AhorcadoComponent } from './pages/juegos/ahorcado/ahorcado.component';
import { EncuestaComponent } from './pages/encuesta/encuesta.component';
import { AppRoutingModule } from './app.routes'; // Archivo donde se configuran las rutas de la aplicación.

@NgModule({
  imports: [
    // Se especifican todos los módulos y componentes que este módulo va a utilizar.
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    LoginComponent,
    SignupComponent,
    HomeComponent,
    AhorcadoComponent,
    EncuestaComponent,
  ],
  providers: [provideHttpClient()],
})
export class AppModule {} // Clase principal del módulo.
