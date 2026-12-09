import { StyleSheet, Text, View } from "react-native";
import { colores, conOpacidad } from "@/utils/colores";

type Props = { texto: string; tipo?: "info" | "alerta" };

export function Aviso({ texto, tipo = "info" }: Props) {
  return (
    <View style={[estilos.caja, tipo === "alerta" ? estilos.alerta : estilos.info]}>
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  caja: { borderRadius: 12, padding: 12 },
  info: { backgroundColor: conOpacidad(colores.tinta, 0.08) },
  alerta: { backgroundColor: conOpacidad(colores.coral, 0.3) },
  texto: { fontSize: 14, lineHeight: 20, color: colores.tinta },
});
