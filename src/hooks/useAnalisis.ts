import { useState } from "react";
import type { Consulta } from "@/utils/consulta";
import { analizarPrecio } from "@/utils/analisis";
import type { Veredicto } from "@/utils/veredicto";

// Llama al análisis y guarda el estado de carga y de error.
export function useAnalisis() {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function analizar(consulta: Consulta): Promise<Veredicto | null> {
    setCargando(true);
    setError(null);
    try {
      return await analizarPrecio(consulta);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Algo salió mal. Intenta otra vez.");
      return null;
    } finally {
      setCargando(false);
    }
  }

  return { analizar, cargando, error };
}
