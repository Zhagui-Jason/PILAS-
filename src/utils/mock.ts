import type { Consulta } from "./consulta";
import type { NivelPrecio, Veredicto } from "./veredicto";

// Veredicto de ejemplo para usar la app sin API key.
// Calcula el nivel comparando el precio con un rango inventado.
export async function veredictoDePrueba(consulta: Consulta): Promise<Veredicto> {
  await new Promise((resolver) => setTimeout(resolver, 1200));

  const minimo = 20;
  const maximo = 35;
  const precio = consulta.precio;
  const nivel = nivelPorPrecio(precio, minimo, maximo);

  return {
    producto: consulta.producto ?? "Producto de ejemplo",
    nivel,
    puntaje: puntajePorNivel[nivel],
    rango: { minimo, maximo, moneda: "USD" },
    confianza: "baja",
    senales:
      nivel === "sospechoso"
        ? ["El precio es mucho más bajo de lo normal: podría ser falso o usado."]
        : nivel === "caro"
          ? ["El descuento anunciado podría partir de un precio inflado."]
          : [],
    alternativas: ["Compara en 2 o 3 tiendas antes de pagar.", "Busca la versión genérica."],
    consejo: "Estos son datos de prueba: todavía no hay API key de Gemini.",
    referencias: [],
  };
}

function nivelPorPrecio(precio: number, minimo: number, maximo: number): NivelPrecio {
  if (precio < minimo * 0.5) return "sospechoso";
  if (precio < minimo) return "buen_precio";
  if (precio <= maximo) return "precio_justo";
  return "caro";
}

const puntajePorNivel: Record<NivelPrecio, number> = {
  buen_precio: 90,
  precio_justo: 70,
  caro: 35,
  sospechoso: 15,
};
