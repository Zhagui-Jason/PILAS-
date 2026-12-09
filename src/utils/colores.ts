// Paleta de Pilas: solo 3 colores. Las variaciones se hacen con opacidad.
export const colores = {
  tinta: "#0F4C5C",
  crema: "#FFF6E9",
  coral: "#FF8A6B",
} as const;

// Agrega opacidad (0 a 1) a un color hex de 6 dígitos.
export function conOpacidad(hex: string, opacidad: number): string {
  const alfa = Math.round(Math.min(Math.max(opacidad, 0), 1) * 255);
  return `${hex}${alfa.toString(16).padStart(2, "0")}`;
}
