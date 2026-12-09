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

// Modelo de Gemini y tienda de Amazon que se consulta (amazon.com = Estados Unidos).
export const MODELO_GEMINI = "gemini-3.8-flash";
export const DOMINIO_AMAZON = "amazon.com";
