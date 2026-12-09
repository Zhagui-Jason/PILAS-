import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import type { Foto } from "@/utils/consulta";

const opciones: ImagePicker.ImagePickerOptions = {
  mediaTypes: ["images"],
  quality: 0.6,
  base64: true,
};

// Maneja la foto del producto: tomarla con la cámara o elegirla de la galería.
export function useFoto() {
  const [foto, setFoto] = useState<Foto | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function tomarFoto() {
    const permiso = await ImagePicker.requestCameraPermissionsAsync();
    if (!permiso.granted) {
      setError("Necesitamos permiso para usar la cámara.");
      return;
    }
    guardar(await ImagePicker.launchCameraAsync(opciones));
  }

  async function elegirDeGaleria() {
    const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permiso.granted) {
      setError("Necesitamos permiso para ver tus fotos.");
      return;
    }
    guardar(await ImagePicker.launchImageLibraryAsync(opciones));
  }

  function guardar(resultado: ImagePicker.ImagePickerResult) {
    if (resultado.canceled) return;
    const asset = resultado.assets[0];
    if (!asset?.base64) {
      setError("No pudimos leer la foto. Intenta con otra.");
      return;
    }
    setError(null);
    setFoto({ uri: asset.uri, base64: asset.base64, mimeType: asset.mimeType ?? "image/jpeg" });
  }

  function quitarFoto() {
    setFoto(null);
  }

  return { foto, error, tomarFoto, elegirDeGaleria, quitarFoto };
}
