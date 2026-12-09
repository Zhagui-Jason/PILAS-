import { router } from "expo-router";
import { StyleSheet, Text } from "react-native";
import { Aviso } from "@/components/Aviso";
import { Boton } from "@/components/Boton";
import { Pantalla } from "@/components/Pantalla";
import { ReferenciasAmazon } from "@/components/ReferenciasAmazon";
import { Semaforo } from "@/components/Semaforo";
import { ListaTexto, Tarjeta } from "@/components/Tarjeta";
import { colores } from "@/utils/colores";
import { formatearPrecio, textoConfianza } from "@/utils/semaforo";
import { leerVeredicto } from "@/utils/ultimoVeredicto";

// Pantalla de resultado: semáforo, rango, señales, alternativas y consejo.
export default function Resultado() {
  const veredicto = leerVeredicto();

  if (!veredicto) {
    return (
      <Pantalla>
        <Aviso texto="No hay un veredicto todavía. Haz una consulta primero." />
        <Boton texto="Volver" onPress={() => router.replace("/")} />
      </Pantalla>
    );
  }

  const { rango } = veredicto;
  return (
    <Pantalla>
      <Text style={estilos.producto}>{veredicto.producto}</Text>
      <Semaforo nivel={veredicto.nivel} puntaje={veredicto.puntaje} />

      <Tarjeta titulo="Rango de precio de referencia">
        <Text style={estilos.rango}>
          {formatearPrecio(rango.minimo, rango.moneda)} – {formatearPrecio(rango.maximo, rango.moneda)}
        </Text>
        <Text style={estilos.texto}>{textoConfianza[veredicto.confianza]}</Text>
      </Tarjeta>

      <Tarjeta titulo="Precios en Amazon">
        <ReferenciasAmazon referencias={veredicto.referencias} />
      </Tarjeta>

      <Tarjeta titulo="Señales de engaño">
        <ListaTexto items={veredicto.senales} vacio="No detectamos señales de engaño." vineta="!" />
      </Tarjeta>

      <Tarjeta titulo="Alternativas">
        <ListaTexto items={veredicto.alternativas} vacio="Sin alternativas por ahora." />
      </Tarjeta>

      <Tarjeta titulo="Nuestro consejo">
        <Text style={estilos.texto}>{veredicto.consejo}</Text>
      </Tarjeta>

      <Aviso texto="Pilas es una segunda opinión, no una garantía. Compara en 2 o 3 tiendas antes de pagar." />
      <Boton texto="Hacer otra consulta" onPress={() => router.back()} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  producto: { fontSize: 22, fontWeight: "700", color: colores.tinta, textAlign: "center" },
  rango: { fontSize: 24, fontWeight: "800", color: colores.tinta },
  texto: { fontSize: 16, lineHeight: 22, color: colores.tinta },
});
