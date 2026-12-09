import type { Veredicto } from "./veredicto";

// Guarda el último veredicto para pasarlo de la pantalla de consulta a la de resultado
// sin meter todo el JSON en la URL.
let ultimo: Veredicto | null = null;

export function guardarVeredicto(veredicto: Veredicto): void {
  ultimo = veredicto;
}

export function leerVeredicto(): Veredicto | null {
  return ultimo;
}
