import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router'; // Se utiliza para gestionar la navegación entre diferentes vistas (componentes). || Routes: Contiene la configuración de rutas de la aplicación.
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { SignupComponent } from './pages/signup/signup.component';
import { EncuestaComponent } from './pages/encuesta/encuesta.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'home', component: HomeComponent },
  { path: 'encuesta', component: EncuestaComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // Configura el enrutamiento principal de la aplicación con las rutas definidas.
  exports: [RouterModule], // Exporta RouterModule para que esté disponible en el módulo principal.
})
export class AppRoutingModule {}
