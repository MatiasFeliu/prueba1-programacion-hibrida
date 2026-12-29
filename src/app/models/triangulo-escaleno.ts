import { FiguraGeometrica } from './figura-geometrica';

/**
 * Clase que representa un triángulo escaleno.
 * Hereda de FiguraGeometrica y utiliza sus tres lados para calcular el perímetro.
 */
export class TrianguloEscaleno extends FiguraGeometrica {

  /**
   * Recibe y almacena las medidas de los tres lados del triángulo.
   */
  constructor(
    public lado1: number,
    public lado2: number,
    public lado3: number
  ) {
    super();
  }

  /**
   * Calcula el perímetro sumando las medidas de los tres lados.
   */
  calcularPerimetro(): number {
    return this.lado1 + this.lado2 + this.lado3;
  }
}
