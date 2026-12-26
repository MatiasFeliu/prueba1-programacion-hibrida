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
export class CirculoComponent {
  radio: number | null = null;
  perimetro: number | null = null;

  calcularPerimetro(): void {
    if (this.radio !== null && this.radio > 0) {
      const circulo = new Circulo(this.radio);
      this.perimetro = circulo.calcularPerimetro();
    } else {
      this.perimetro = null;
    }
  }
}