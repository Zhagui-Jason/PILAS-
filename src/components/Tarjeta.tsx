import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import { colores, conOpacidad } from "@/utils/colores";

type Props = { titulo: string; children: ReactNode };

export function Tarjeta({ titulo, children }: Props) {
  return (
    <View style={estilos.tarjeta}>
      <Text style={estilos.titulo}>{titulo}</Text>
      {children}
    </View>
  );
}

type ListaProps = { items: string[]; vacio: string; vineta?: string };

// Lista simple con viñetas. Muestra un texto si no hay elementos.
export function ListaTexto({ items, vacio, vineta = "•" }: ListaProps) {
  if (items.length === 0) return <Text style={estilos.texto}>{vacio}</Text>;
  return (
    <View style={estilos.lista}>
      {items.map((item) => (
        <Text key={item} style={estilos.texto}>
          {vineta} {item}
        </Text>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: conOpacidad(colores.tinta, 0.12),
  },
  titulo: { fontSize: 17, fontWeight: "700", color: colores.tinta },
  lista: { gap: 6 },
  texto: { fontSize: 16, lineHeight: 22, color: colores.tinta },
});
