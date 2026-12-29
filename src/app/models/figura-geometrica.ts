/**
 * Clase abstracta que representa una figura geométrica.
 * Sirve como base para las demás figuras del proyecto.
 */

export abstract class FiguraGeometrica {
  /**
   * Método que deben implementar las clases hijas
   * para calcular el perímetro de cada figura.
   */
  abstract calcularPerimetro(): number;
}