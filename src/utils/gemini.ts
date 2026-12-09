import { z } from "zod";
import { claves, MODELO_GEMINI } from "./config";
import type { Foto } from "./consulta";

const URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

// Envía un prompt (y opcionalmente una foto) a Gemini y devuelve el JSON que responde.
export async function pedirJsonAGemini(prompt: string, foto?: Foto): Promise<unknown> {
  const partes: object[] = [{ text: prompt }];
  if (foto) {
    partes.push({ inline_data: { mime_type: foto.mimeType, data: foto.base64 } });
  }

  const respuesta = await fetch(`${URL_BASE}/${MODELO_GEMINI}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": claves.gemini },
    body: JSON.stringify({
      contents: [{ parts: partes }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });

  if (!respuesta.ok) {
    throw new Error(mensajeDeError(respuesta.status));
  }

  const cuerpo = await respuesta.json();
  const texto: unknown = cuerpo?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof texto !== "string") {
    throw new Error("Gemini no devolvió una respuesta.");
  }
  try {
    return JSON.parse(texto);
  } catch {
    throw new Error("Gemini respondió en un formato que no entendemos.");
  }
}

const identificacionSchema = z.object({ busqueda: z.string() });

// Pide a Gemini solo el nombre del producto de la foto, para buscarlo en Amazon.
export async function identificarProducto(prompt: string, foto: Foto): Promise<string> {
  const datos = identificacionSchema.safeParse(await pedirJsonAGemini(prompt, foto));
  return datos.success ? datos.data.busqueda : "";
}

function mensajeDeError(estado: number): string {
  if (estado === 400 || estado === 403) return "La API key de Gemini no es válida. Revisa tu archivo .env.";
  if (estado === 404) return "El modelo de Gemini no existe. Revisa MODELO_GEMINI en utils/config.ts.";
  if (estado === 429) return "Se acabó el límite de Gemini por ahora. Intenta en un minuto.";
  return `Gemini respondió con un error (${estado}).`;
}
