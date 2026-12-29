import { TrianguloEscaleno } from './triangulo-escaleno';

/**
 * Clase que representa un triángulo equilátero.
 * Hereda de TrianguloEscaleno porque sus tres lados tienen la misma medida.
 */
export class TrianguloEquilatero extends TrianguloEscaleno {

  /**
   * Recibe la medida de un lado y la utiliza para inicializar los tres lados.
   */
  constructor(lado: number) {
    super(lado, lado, lado);
  }
}
