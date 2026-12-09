import { buscarEnAmazon } from "./amazon";
import { hayClaveGemini } from "./config";
import type { Consulta } from "./consulta";
import { identificarProducto, pedirJsonAGemini } from "./gemini";
import { veredictoDePrueba } from "./mock";
import { armarPrompt, promptIdentificar } from "./prompt";
import { validarVeredicto, type Veredicto } from "./veredicto";

// Flujo completo:
// 1. Saber qué producto es (texto de la persona o Gemini mirando la foto).
// 2. Buscar precios de referencia en Amazon.
// 3. Gemini junta todo y devuelve el veredicto, que se valida con Zod.
// Sin clave de Gemini se usan datos de prueba. Sin clave de Amazon, Gemini estima solo.
export async function analizarPrecio(consulta: Consulta): Promise<Veredicto> {
  if (!hayClaveGemini()) return veredictoDePrueba(consulta);

  const termino = await terminoDeBusqueda(consulta);
  const referencias = await buscarEnAmazon(termino);
  const respuesta = await pedirJsonAGemini(armarPrompt(consulta, referencias), consulta.foto);
  const veredicto = validarVeredicto(respuesta);
  return { ...veredicto, referencias };
}

async function terminoDeBusqueda(consulta: Consulta): Promise<string> {
  if (consulta.producto) return consulta.producto;
  if (!consulta.foto) return "";
  try {
    return await identificarProducto(promptIdentificar, consulta.foto);
  } catch {
    return "";
  }
}
