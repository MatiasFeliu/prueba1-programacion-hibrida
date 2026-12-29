import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonImg,
  IonInput,
  IonItem,
  IonLabel,
  IonText
} from '@ionic/angular';
import { Circulo } from '../../models/circulo';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonImg,
    IonInput,
    IonItem,
    IonLabel,
    IonText
  ],
})

/**
 * Componente encargado de recibir el radio
 * y mostrar el perímetro calculado de un círculo.
 */
export class CirculoComponent {

  // Almacena el radio ingresado por el usuario.
  radio: number | null = null;

  // Guarda el resultado del cálculo del perímetro.
  perimetro: number | null = null;

  /**
   * Valida que el radio sea mayor que cero y calcula el perímetro.
   * Si el valor no es válido, limpia el resultado.
   */
  calcularPerimetro(): void {
    if (this.radio !== null && this.radio > 0) {
      const circulo = new Circulo(this.radio);
      this.perimetro = circulo.calcularPerimetro();
    } else {
      this.perimetro = null;
    }
  }
}
