import type { Consulta } from "./consulta";

// Instrucciones para Gemini. Pide un JSON con el formato de utils/veredicto.ts.
export function armarPrompt(consulta: Consulta): string {
  const datos = [
    `Precio que piden: ${consulta.precio}`,
    consulta.producto ? `Producto según la persona: ${consulta.producto}` : "",
    consulta.tienda ? `Tienda: ${consulta.tienda}` : "",
    consulta.foto ? "Se adjunta una foto del producto u oferta." : "No hay foto.",
  ].filter(Boolean);

  return `Eres Pilas, un asistente que protege el bolsillo de personas en Ecuador.
Analiza el producto y di si el precio es razonable. Detecta señales de engaño
(precios tachados inflados, descuentos exagerados, urgencia falsa, vendedor sin garantía).
Si no estás seguro, baja la confianza. No inventes precios exactos: da un rango estimado.

${datos.join("\n")}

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
