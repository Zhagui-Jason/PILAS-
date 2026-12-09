import { z } from "zod";
import { claves, hayClaveAmazon, PAIS_AMAZON } from "./config";
import type { Referencia } from "./veredicto";

const URL_BUSQUEDA = "https://api.openwebninja.com/realtime-amazon-data/search";
const MAXIMO_REFERENCIAS = 5;

// Solo los campos que usamos; el resto de la respuesta se ignora.
const productoSchema = z.object({
  product_title: z.string(),
  product_price: z.string().nullish(),
  currency: z.string().nullish(),
  product_url: z.string().nullish(),
});

const respuestaSchema = z.object({
  data: z.object({ products: z.array(z.unknown()) }),
});

// Busca el producto en Amazon y devuelve precios de referencia.
// Si no hay clave o algo falla, devuelve una lista vacía para que el análisis siga.
export async function buscarEnAmazon(termino: string): Promise<Referencia[]> {
  if (!hayClaveAmazon() || !termino.trim()) return [];
  try {
    const parametros = new URLSearchParams({ query: termino, country: PAIS_AMAZON });
    const respuesta = await fetch(`${URL_BUSQUEDA}?${parametros}`, {
      headers: { "x-api-key": claves.amazon },
    });
    if (!respuesta.ok) return [];

    const cuerpo = respuestaSchema.safeParse(await respuesta.json());
    if (!cuerpo.success) return [];
    return cuerpo.data.data.products
      .map(aReferencia)
      .filter((r): r is Referencia => r !== null)
      .slice(0, MAXIMO_REFERENCIAS);
  } catch {
    return [];
  }
}

function aReferencia(dato: unknown): Referencia | null {
  const producto = productoSchema.safeParse(dato);
  if (!producto.success) return null;
  const precio = leerPrecio(producto.data.product_price);
  if (precio === null) return null;
  return {
    titulo: producto.data.product_title,
    precio,
    moneda: producto.data.currency ?? "USD",
    url: producto.data.product_url ?? undefined,
  };
}

// Convierte "$1,154.50" en 1154.5.
function leerPrecio(texto: string | null | undefined): number | null {
  if (!texto) return null;
  const numero = Number(texto.replace(/[^0-9.]/g, ""));
  return Number.isFinite(numero) && numero > 0 ? numero : null;
}
