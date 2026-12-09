import { zodResolver } from "@hookform/resolvers/zod";
import { router } from "expo-router";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { armarConsulta, consultaInicial, consultaSchema, type ConsultaFormulario } from "@/utils/consulta";
import { guardarVeredicto } from "@/utils/ultimoVeredicto";
import { useAnalisis } from "./useAnalisis";
import { useFoto } from "./useFoto";

// Une el formulario, la foto y el análisis de la pantalla de consulta.
export function useConsultaForm() {
  const formulario = useForm<ConsultaFormulario>({
    resolver: zodResolver(consultaSchema),
    defaultValues: consultaInicial,
  });
  const fotoEstado = useFoto();
  const analisis = useAnalisis();
  const [aviso, setAviso] = useState<string | null>(null);

  const enviar = formulario.handleSubmit(async (datos) => {
    if (!fotoEstado.foto && !datos.producto) {
      setAviso("Toma una foto o escribe el nombre del producto.");
      return;
    }
    setAviso(null);
    const veredicto = await analisis.analizar(armarConsulta(datos, fotoEstado.foto));
    if (veredicto) {
      guardarVeredicto(veredicto);
      router.push("/resultado");
    }
  });

  return {
    control: formulario.control,
    enviar,
    fotoEstado,
    cargando: analisis.cargando,
    error: aviso ?? fotoEstado.error ?? analisis.error,
  };
}
