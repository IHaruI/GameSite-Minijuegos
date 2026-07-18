import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  FormArray,
} from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-encuesta',
  standalone: true,
  templateUrl: './encuesta.component.html',
  styleUrls: ['./encuesta.component.css'],
  imports: [ReactiveFormsModule, CommonModule],
})
export class EncuestaComponent {
  encuestaForm: FormGroup;
  mensajeExito = '';
  mensajeError = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private firestore: Firestore,
  ) {
    this.encuestaForm = this.fb.group({
      nombre: ['', Validators.required],
      apellido: ['', Validators.required],
      edad: ['', [Validators.required, Validators.min(18), Validators.max(99)]],
      telefono: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]*$'),
          Validators.maxLength(10),
        ],
      ],
      preguntas: this.fb.group({
        pregunta1: ['', Validators.required],
        pregunta2: this.fb.array([], Validators.required), // Cambiado a FormArray
        pregunta3: ['', Validators.required],
      }),
    });
  }

  // Método para manejar cambios en las casillas de verificación
  onCheckboxChange(event: any) {
    const pregunta2: FormArray = this.encuestaForm.get(
      'preguntas.pregunta2',
    ) as FormArray;

    if (event.target.checked) {
      // Agregar valor al FormArray
      pregunta2.push(this.fb.control(event.target.value));
    } else {
      // Encontrar y eliminar el valor del FormArray
      const index = pregunta2.controls.findIndex(
        (x) => x.value === event.target.value,
      );
      pregunta2.removeAt(index);
    }
  }

  // Método para enviar la encuesta
  async enviarEncuesta() {
    if (this.encuestaForm.valid) {
      const usuario = this.authService.obtenerUsuarioActual();

      if (!usuario) {
        this.mensajeError = 'No se pudo identificar al usuario.';
        return;
      }

      const encuestaData = {
        ...this.encuestaForm.value,
        userId: usuario.uid,
      };

      const encuestaCollection = collection(this.firestore, 'encuestas');

      try {
        await addDoc(encuestaCollection, encuestaData);

        this.mensajeExito =
          '✅ ¡Encuesta enviada correctamente! Muchas gracias por tu opinión.';
        this.mensajeError = '';

        this.encuestaForm.reset();

        // Limpia también los checkboxes
        (this.encuestaForm.get('preguntas.pregunta2') as FormArray).clear();

        setTimeout(() => {
          this.mensajeExito = '';
        }, 4000);
      } catch (error) {
        console.error('Error al guardar la encuesta:', error);

        this.mensajeError =
          'Ocurrió un error al enviar la encuesta. Intentá nuevamente.';

        setTimeout(() => {
          this.mensajeError = '';
        }, 4000);
      }
    } else {
      this.encuestaForm.markAllAsTouched();
    }
  }
}
