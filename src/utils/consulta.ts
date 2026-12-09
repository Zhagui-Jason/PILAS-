import { z } from "zod";

// Datos que escribe la persona en el formulario.
export const consultaSchema = z.object({
  precio: z
    .string()
    .trim()
    .min(1, "Escribe el precio que te piden.")
    .regex(/^\d+([.,]\d{1,2})?$/, "Usa solo números, por ejemplo 25.50.")
    .refine((valor) => aNumero(valor) > 0, "El precio debe ser mayor que 0."),
  producto: z.string().trim().max(80, "Máximo 80 caracteres."),
  tienda: z.string().trim().max(60, "Máximo 60 caracteres."),
});

export type ConsultaFormulario = z.infer<typeof consultaSchema>;

export const consultaInicial: ConsultaFormulario = {
  precio: "",
  producto: "",
  tienda: "",
};

// Foto elegida por la persona, lista para enviar a la IA.
export type Foto = {
  uri: string;
  base64: string;
  mimeType: string;
};

// Todo lo que necesita el análisis.
export type Consulta = {
  precio: number;
  producto?: string;
  tienda?: string;
  foto?: Foto;
};

export function aNumero(valor: string): number {
  return Number(valor.replace(",", "."));
}

export function armarConsulta(datos: ConsultaFormulario, foto: Foto | null): Consulta {
  return {
    precio: aNumero(datos.precio),
    producto: datos.producto || undefined,
    tienda: datos.tienda || undefined,
    foto: foto ?? undefined,
  };
}
