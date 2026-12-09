import { z } from "zod";
import { claves, hayClaveAmazon, DOMINIO_AMAZON } from "./config";
import type { Referencia } from "./veredicto";

// SerpApi, motor de Amazon: https://serpapi.com/amazon-search-api
const URL_BUSQUEDA = "https://serpapi.com/search.json";
const MAXIMO_REFERENCIAS = 5;

// Solo los campos que usamos; el resto de la respuesta se ignora.
const productoSchema = z.object({
  title: z.string(),
  link: z.string().nullish(),
  price: z.string().nullish(),
  extracted_price: z.number().nullish(),
});

const respuestaSchema = z.object({
  organic_results: z.array(z.unknown()).default([]),
});

// Busca el producto en Amazon y devuelve precios de referencia.
// Si no hay clave o algo falla, devuelve una lista vacía para que el análisis siga.
export async function buscarEnAmazon(termino: string): Promise<Referencia[]> {
  if (!hayClaveAmazon() || !termino.trim()) return [];
  try {
    const parametros = new URLSearchParams({
      engine: "amazon",
      k: termino,
      amazon_domain: DOMINIO_AMAZON,
      api_key: claves.amazon,
    });
    const respuesta = await fetch(`${URL_BUSQUEDA}?${parametros}`);
    if (!respuesta.ok) return [];

    const cuerpo = respuestaSchema.safeParse(await respuesta.json());
    if (!cuerpo.success) return [];
    return cuerpo.data.organic_results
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
  const precio = producto.data.extracted_price ?? leerPrecio(producto.data.price);
  if (!precio || precio <= 0) return null;
  return {
    titulo: producto.data.title,
    precio,
    moneda: "USD",
    url: producto.data.link ?? undefined,
  };
}

// Convierte "$1,154.50" en 1154.5.
function leerPrecio(texto: string | null | undefined): number | null {
  if (!texto) return null;
  const numero = Number(texto.replace(/[^0-9.]/g, ""));
  return Number.isFinite(numero) && numero > 0 ? numero : null;
}
