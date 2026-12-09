import type { Consulta } from "./consulta";
import { veredictoDePrueba } from "./mock";
import { armarPrompt } from "./prompt";
import { validarVeredicto, type Veredicto } from "./veredicto";

// Modelo y endpoint de Gemini (Google AI Studio).
const MODELO = "gemini-3.8-flash";
const URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

// La API key se configurará después. Mientras no exista, se usa el mock.
const API_KEY = process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? "";

export function hayApiKey(): boolean {
  return API_KEY.length > 0;
}

// Punto de entrada del análisis: usa Gemini si hay clave, si no, datos de prueba.
export async function analizarPrecio(consulta: Consulta): Promise<Veredicto> {
  if (!hayApiKey()) return veredictoDePrueba(consulta);
  return pedirAGemini(consulta);
}

async function pedirAGemini(consulta: Consulta): Promise<Veredicto> {
  const partes: object[] = [{ text: armarPrompt(consulta) }];
  if (consulta.foto) {
    partes.push({
      inline_data: { mime_type: consulta.foto.mimeType, data: consulta.foto.base64 },
    });
  }

  const respuesta = await fetch(`${URL_BASE}/${MODELO}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": API_KEY },
    body: JSON.stringify({
      contents: [{ parts: partes }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });

  if (!respuesta.ok) {
    throw new Error(`Gemini respondió con un error (${respuesta.status}).`);
  }

  const cuerpo = await respuesta.json();
  const texto: unknown = cuerpo?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof texto !== "string") {
    throw new Error("Gemini no devolvió un veredicto.");
  }
  return validarVeredicto(JSON.parse(texto));
}
