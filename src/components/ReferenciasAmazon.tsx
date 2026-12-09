import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { colores, conOpacidad } from "@/utils/colores";
import { formatearPrecio } from "@/utils/semaforo";
import type { Referencia } from "@/utils/veredicto";

type Props = { referencias: Referencia[] };

// Lista de precios reales encontrados en Amazon. Cada uno abre la página del producto.
export function ReferenciasAmazon({ referencias }: Props) {
  if (referencias.length === 0) {
    return <Text style={estilos.texto}>No encontramos este producto en Amazon.</Text>;
  }
  return (
    <View style={estilos.lista}>
      {referencias.map((r, i) => (
        <Pressable
          key={`${r.titulo}-${i}`}
          disabled={!r.url}
          onPress={() => r.url && Linking.openURL(r.url)}
          accessibilityRole={r.url ? "link" : undefined}
          style={estilos.fila}
        >
          <Text style={estilos.titulo} numberOfLines={2}>
            {r.titulo}
          </Text>
          <Text style={estilos.precio}>{formatearPrecio(r.precio, r.moneda)}</Text>
        </Pressable>
      ))}
      <Text style={estilos.nota}>Precios de Amazon sin envío ni impuestos a Ecuador.</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  lista: { gap: 10 },
  fila: {
    flexDirection: "row",
    gap: 12,
    alignItems: "center",
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: conOpacidad(colores.tinta, 0.1),
  },
  titulo: { flex: 1, fontSize: 15, color: colores.tinta },
  precio: { fontSize: 16, fontWeight: "800", color: colores.tinta },
  texto: { fontSize: 16, color: colores.tinta },
  nota: { fontSize: 13, color: conOpacidad(colores.tinta, 0.7) },
});
