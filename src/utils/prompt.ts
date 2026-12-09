import type { Consulta } from "./consulta";
import type { Referencia } from "./veredicto";

// Paso 1: identificar el producto de la foto para buscarlo en Amazon.
export const promptIdentificar = `Mira la foto e identifica el producto principal.
Responde SOLO con un JSON: { "busqueda": "marca y modelo o nombre corto en inglés" }`;

// Paso 2: instrucciones para el veredicto. Pide un JSON con el formato de utils/veredicto.ts.
export function armarPrompt(consulta: Consulta, referencias: Referencia[]): string {
  const datos = [
    `Precio que piden: ${consulta.precio} USD`,
    consulta.producto ? `Producto según la persona: ${consulta.producto}` : "",
    consulta.tienda ? `Tienda: ${consulta.tienda}` : "",
    consulta.foto ? "Se adjunta una foto del producto u oferta." : "No hay foto.",
  ].filter(Boolean);

  return `Eres Pilas, un asistente que protege el bolsillo de personas en Ecuador.
Analiza el producto y di si el precio es razonable. Detecta señales de engaño
(precios tachados inflados, descuentos exagerados, urgencia falsa, vendedor sin garantía).
Si no estás seguro, baja la confianza. No inventes precios exactos: da un rango.

${datos.join("\n")}

${textoReferencias(referencias)}

Responde SOLO con un JSON con esta forma exacta:
{
  "producto": "nombre corto del producto",
  "nivel": "buen_precio" | "precio_justo" | "caro" | "sospechoso",
  "puntaje": número entero de 0 a 100 (100 = excelente compra),
  "rango": { "minimo": número, "maximo": número, "moneda": "USD" },
  "confianza": "alta" | "media" | "baja",
  "senales": ["señal de engaño detectada", ...],
  "alternativas": ["alternativa concreta", ...],
  "consejo": "un consejo breve y concreto en español"
}`;
}

function textoReferencias(referencias: Referencia[]): string {
  if (referencias.length === 0) {
    return "No hay precios de referencia: estima el rango y usa confianza media o baja.";
  }
  const lineas = referencias.map((r) => `- ${r.titulo}: ${r.precio} ${r.moneda}`);
  return `Precios de referencia en Amazon (pueden no incluir envío ni impuestos a Ecuador;
algunos pueden ser otro producto, ignóralos si no coinciden):
${lineas.join("\n")}`;
}
