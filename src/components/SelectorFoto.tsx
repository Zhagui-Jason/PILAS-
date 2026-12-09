import { Image } from "expo-image";
import { Pressable, StyleSheet, Text, View } from "react-native";
import type { Foto } from "@/utils/consulta";
import { colores, conOpacidad } from "@/utils/colores";
import { Boton } from "./Boton";

type Props = {
  foto: Foto | null;
  onTomar: () => void;
  onElegir: () => void;
  onQuitar: () => void;
};

// Muestra la foto elegida o los botones para tomar una.
export function SelectorFoto({ foto, onTomar, onElegir, onQuitar }: Props) {
  if (foto) {
    return (
      <View style={estilos.contenedor}>
        <Image source={{ uri: foto.uri }} style={estilos.imagen} contentFit="cover" />
        <Pressable onPress={onQuitar} accessibilityRole="button">
          <Text style={estilos.quitar}>Quitar foto</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[estilos.contenedor, estilos.vacio]}>
      <Text style={estilos.ayuda}>Fotografía el producto o la oferta</Text>
      <View style={estilos.botones}>
        <View style={estilos.boton}>
          <Boton texto="Cámara" variante="secundario" onPress={onTomar} />
        </View>
        <View style={estilos.boton}>
          <Boton texto="Galería" variante="secundario" onPress={onElegir} />
        </View>
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: { gap: 10, alignItems: "center" },
  vacio: {
    padding: 18,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: conOpacidad(colores.tinta, 0.25),
  },
  imagen: { width: "100%", height: 220, borderRadius: 16 },
  quitar: { color: colores.tinta, fontWeight: "600", textDecorationLine: "underline" },
  ayuda: { fontSize: 16, color: colores.tinta },
  botones: { flexDirection: "row", gap: 10, alignSelf: "stretch" },
  boton: { flex: 1 },
});
