import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";
import { colores, conOpacidad } from "@/utils/colores";

type Props = {
  texto: string;
  onPress: () => void;
  variante?: "principal" | "secundario";
  cargando?: boolean;
};

export function Boton({ texto, onPress, variante = "principal", cargando = false }: Props) {
  const principal = variante === "principal";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={cargando}
      style={({ pressed }) => [
        estilos.base,
        principal ? estilos.principal : estilos.secundario,
        (pressed || cargando) && estilos.presionado,
      ]}
    >
      {cargando ? (
        <ActivityIndicator color={colores.tinta} />
      ) : (
        <Text style={[estilos.texto, !principal && estilos.textoSecundario]}>{texto}</Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: 14,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  principal: { backgroundColor: colores.coral },
  secundario: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: conOpacidad(colores.tinta, 0.3),
  },
  presionado: { opacity: 0.7 },
  texto: { fontSize: 17, fontWeight: "700", color: colores.tinta },
  textoSecundario: { fontWeight: "600" },
});
