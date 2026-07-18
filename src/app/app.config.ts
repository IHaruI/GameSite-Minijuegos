import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { provideHttpClient } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'saladejuegos-galimanypatricio',
        appId: '1:663008145162:web:dafa8b0725341d9d8594f3',
        storageBucket: 'saladejuegos-galimanypatricio.appspot.com',
        apiKey: 'AIzaSyCXQi8wD6I2DfFtGDO2uNhHApL3N-VDWRs',
        authDomain: 'saladejuegos-galimanypatricio.firebaseapp.com',
        messagingSenderId: '663008145162',
        measurementId: 'G-99347LCFR5',
      })
    ),
    provideAuth(() => getAuth()),
    provideFirestore(() => getFirestore()),
    provideStorage(() => getStorage()),
    provideHttpClient(),
  ],
};
