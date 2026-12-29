import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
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
import { TrianguloEscaleno } from '../../models/triangulo-escaleno';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
 * Componente encargado de recibir los tres lados
 * y mostrar el perímetro de un triángulo escaleno.
 */
export class TrianguloComponent {

  // Almacenan las medidas ingresadas por el usuario.
  lado1: number | null = null;
  lado2: number | null = null;
  lado3: number | null = null;

  // Guarda el resultado del cálculo del perímetro.
  perimetro: number | null = null;

  // Almacena el mensaje cuando las medidas no son válidas.
  mensajeError: string = '';

  /**
   * Valida las medidas ingresadas y comprueba que cumplan
   * la desigualdad triangular antes de calcular el perímetro.
   */
  calcularPerimetro(): void {
    if (
      this.lado1 !== null && this.lado1 > 0 &&
      this.lado2 !== null && this.lado2 > 0 &&
      this.lado3 !== null && this.lado3 > 0 &&
      this.lado1 + this.lado2 > this.lado3 &&
      this.lado1 + this.lado3 > this.lado2 &&
      this.lado2 + this.lado3 > this.lado1
    ) {
      const triangulo = new TrianguloEscaleno(
        this.lado1,
        this.lado2,
        this.lado3
      );

      // Calcula el perímetro y limpia cualquier mensaje de error anterior.
      this.perimetro = triangulo.calcularPerimetro();
      this.mensajeError = '';
    } else {
      // Limpia el resultado y muestra un mensaje si las medidas no son válidas.
      this.perimetro = null;
      this.mensajeError = 'Los lados ingresados no forman un triángulo válido.';
    }
  }
}
