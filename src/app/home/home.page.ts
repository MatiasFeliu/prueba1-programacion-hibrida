import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonSelect,
  IonSelectOption,
  IonText,
  IonItem,
  IonLabel
} from '@ionic/angular';
import { CirculoComponent } from '../components/circulo/circulo.component';
import { TrianguloComponent } from '../components/triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSelect,
    IonSelectOption,
    IonText,
    IonItem,
    IonLabel,
    CirculoComponent,
    TrianguloComponent
  ],
})

/**
 * Página principal de la aplicación.
 * Permite seleccionar la figura geométrica que se desea calcular.
 */
export class HomePage {

  // Almacena la figura seleccionada por el usuario.
  figuraSeleccionada: string = '';
}
