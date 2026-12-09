// Claves leídas del archivo .env (ver .env.example en la raíz del proyecto).
// Expo solo reemplaza las variables si se escriben completas: process.env.EXPO_PUBLIC_...
export const claves = {
  gemini: process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? "",
  amazon: process.env.EXPO_PUBLIC_AMAZON_API_KEY ?? "",
};

export function hayClaveGemini(): boolean {
  return claves.gemini.trim().length > 0;
}

export function hayClaveAmazon(): boolean {
  return claves.amazon.trim().length > 0;
}

// Modelo de Gemini y país de la tienda de Amazon que se consulta.
export const MODELO_GEMINI = "gemini-3.8-flash";
export const PAIS_AMAZON = "US";
