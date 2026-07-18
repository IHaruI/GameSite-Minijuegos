import { Injectable } from '@angular/core';
import {
  Auth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  User,
  onAuthStateChanged,
  updateProfile,
} from '@angular/fire/auth'; // Métodos proporcionados por Firebase para la autenticación de usuarios.
import { signOut } from 'firebase/auth';
import { Observable } from 'rxjs';
import { Firestore, doc, setDoc } from '@angular/fire/firestore'; // Para interactuar con Firestore, la base de datos de Firebase.

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  usuario$: Observable<User | null>; // Emite el estado del usuario autenticado (si el usuario está conectado o no).
  usuarioCargado: Promise<boolean>; // Nuevo atributo que permitirá esperar hasta que el estado de autenticación esté cargado.

  constructor(private auth: Auth, private firestore: Firestore) {
    // Inicializamos el Promise para manejar la carga del estado de autenticación.
    this.usuarioCargado = new Promise((resolve) => {
      onAuthStateChanged(this.auth, (usuario) => {
        if (usuario) {
          resolve(true); // El usuario está autenticado.
        } else {
          resolve(false); // No hay usuario autenticado.
        }
      });
    });

    // Observa los cambios en el estado de autenticación.
    this.usuario$ = new Observable<User | null>((observer) => {
      const unsubscribe = onAuthStateChanged(this.auth, (usuario) => {
        observer.next(usuario);
      });
      return unsubscribe;
    });
  }

  // Retorna un observable que emite un booleano indicando si hay un usuario autenticado.
  estaConectado(): Observable<boolean> {
    return new Observable((observer) => {
      this.usuario$.subscribe((usuario) => {
        observer.next(!!usuario);
      });
    });
  }

  // Registra un nuevo usuario en Firebase Authentication usando correo, contraseña y nombre de usuario.
  async registrar(
    correo: string,
    contrasena: string,
    nombreUsuario: string
  ): Promise<void> {
    try {
      const credencialUsuario = await createUserWithEmailAndPassword(
        this.auth,
        correo,
        contrasena
      );

      await updateProfile(credencialUsuario.user, {
        displayName: nombreUsuario,
      });

      const referenciaUsuario = doc(
        this.firestore,
        `usuarios/${credencialUsuario.user.uid}`
      );
      await setDoc(referenciaUsuario, {
        nombreUsuario: nombreUsuario,
        createdAt: new Date(),
      });
    } catch (error) {
      throw error;
    }
  }

  // Inicia sesión con un correo y contraseña usando Firebase Authentication.
  iniciarSesion(correo: string, contrasena: string): Promise<void> {
    return signInWithEmailAndPassword(this.auth, correo, contrasena)
      .then((credencialUsuario) => {
        console.log('Usuario autenticado:', credencialUsuario.user);
      })
      .catch((error) => {
        throw error;
      });
  }

  // Retorna el usuario actual autenticado (si existe), a través de this.auth.currentUser.
  obtenerUsuarioActual(): User | null {
    return this.auth.currentUser;
  }

  // Cierra la sesión del usuario llamando a signOut de Firebase.
  cerrarSesion(): Promise<void> {
    return signOut(this.auth);
  }
}
