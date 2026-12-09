import { z } from "zod";

// Contrato del veredicto: lo produce el análisis y lo muestra la pantalla de resultado.
// Cambiarlo requiere avisar al equipo.
export const nivelesPrecio = ["buen_precio", "precio_justo", "caro", "sospechoso"] as const;

// Precio real encontrado en Amazon (lo agrega la app, no la IA).
export const referenciaSchema = z.object({
  titulo: z.string(),
  precio: z.number().positive(),
  moneda: z.string(),
  url: z.string().optional(),
});

export const veredictoSchema = z.object({
  producto: z.string().min(1),
  nivel: z.enum(nivelesPrecio),
  puntaje: z.number().int().min(0).max(100),
  rango: z.object({
    minimo: z.number().nonnegative(),
    maximo: z.number().nonnegative(),
    moneda: z.string().min(1),
  }),
  confianza: z.enum(["alta", "media", "baja"]),
  senales: z.array(z.string()),
  alternativas: z.array(z.string()),
  consejo: z.string().min(1),
  referencias: z.array(referenciaSchema).default([]),
});

export type Veredicto = z.infer<typeof veredictoSchema>;
export type Referencia = z.infer<typeof referenciaSchema>;
export type NivelPrecio = Veredicto["nivel"];
export type Confianza = Veredicto["confianza"];

// Valida datos desconocidos (por ejemplo, la respuesta de la IA).
export function validarVeredicto(datos: unknown): Veredicto {
  const resultado = veredictoSchema.safeParse(datos);
  if (!resultado.success) {
    throw new Error("La respuesta de la IA no tiene el formato esperado.");
  }
  return resultado.data;
}
