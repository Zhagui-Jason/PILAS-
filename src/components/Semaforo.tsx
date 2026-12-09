import { StyleSheet, Text, View } from "react-native";
import { estiloPorNivel } from "@/utils/semaforo";
import type { NivelPrecio } from "@/utils/veredicto";

type Props = { nivel: NivelPrecio; puntaje: number };

// Tarjeta grande con el veredicto: icono, título, puntaje y descripción.
export function Semaforo({ nivel, puntaje }: Props) {
  const estilo = estiloPorNivel[nivel];
  return (
    <View
      style={[estilos.tarjeta, { backgroundColor: estilo.fondo }]}
      accessible
      accessibilityLabel={`${estilo.titulo}. Puntaje ${puntaje} de 100. ${estilo.descripcion}`}
    >
      <Text style={[estilos.icono, { color: estilo.texto }]}>{estilo.icono}</Text>
      <Text style={[estilos.titulo, { color: estilo.texto }]}>{estilo.titulo}</Text>
      <Text style={[estilos.puntaje, { color: estilo.texto }]}>{puntaje}/100</Text>
      <Text style={[estilos.descripcion, { color: estilo.texto }]}>{estilo.descripcion}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: { borderRadius: 20, padding: 24, alignItems: "center", gap: 4 },
  icono: { fontSize: 44, fontWeight: "800" },
  titulo: { fontSize: 30, fontWeight: "800" },
  puntaje: { fontSize: 20, fontWeight: "700" },
  descripcion: { fontSize: 16, textAlign: "center", marginTop: 4 },
});
