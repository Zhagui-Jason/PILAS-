import { colores, conOpacidad } from "./colores";
import type { Confianza, NivelPrecio } from "./veredicto";

// Sin rojo, amarillo ni verde: cada nivel se distingue por tono, icono y texto.
type EstiloNivel = {
  titulo: string;
  icono: string;
  descripcion: string;
  fondo: string;
  texto: string;
};

export const estiloPorNivel: Record<NivelPrecio, EstiloNivel> = {
  buen_precio: {
    titulo: "Buen precio",
    icono: "★",
    descripcion: "Está por debajo de lo normal. ¡Aprovecha!",
    fondo: colores.tinta,
    texto: colores.crema,
  },
  precio_justo: {
    titulo: "Precio justo",
    icono: "✓",
    descripcion: "Está dentro de lo que suele costar.",
    fondo: conOpacidad(colores.tinta, 0.15),
    texto: colores.tinta,
  },
  caro: {
    titulo: "Caro",
    icono: "↑",
    descripcion: "Está por encima de lo normal. Compara antes de pagar.",
    fondo: conOpacidad(colores.coral, 0.35),
    texto: colores.tinta,
  },
  sospechoso: {
    titulo: "Sospechoso",
    icono: "!",
    descripcion: "Hay señales de engaño. ¡Pilas!",
    fondo: colores.coral,
    texto: colores.tinta,
  },
};

export const textoConfianza: Record<Confianza, string> = {
  alta: "Confianza alta",
  media: "Confianza media",
  baja: "Confianza baja",
};

export function formatearPrecio(valor: number, moneda = "USD"): string {
  return `${moneda === "USD" ? "$" : `${moneda} `}${valor.toFixed(2)}`;
}
