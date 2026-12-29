import { FiguraGeometrica } from './figura-geometrica';

/**
 * Clase que representa un círculo.
 * Hereda de FiguraGeometrica y utiliza el radio para calcular su perímetro.
 */
export class Circulo extends FiguraGeometrica {

  /**
   * Recibe y almacena el radio del círculo.
   */
  constructor(public radio: number) {
    super();
  }

  /**
   * Calcula el perímetro del círculo utilizando la fórmula 2 × π × radio.
   */
  calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}
