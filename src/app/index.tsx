import { StyleSheet, Text, View } from "react-native";
import { Aviso } from "@/components/Aviso";
import { Boton } from "@/components/Boton";
import { CampoTexto } from "@/components/CampoTexto";
import { Pantalla } from "@/components/Pantalla";
import { SelectorFoto } from "@/components/SelectorFoto";
import { useConsultaForm } from "@/hooks/useConsultaForm";
import { colores } from "@/utils/colores";
import { hayClaveGemini } from "@/utils/config";

// Pantalla de consulta: foto + precio (producto y tienda opcionales).
export default function Consulta() {
  const { control, enviar, fotoEstado, cargando, error } = useConsultaForm();

  return (
    <Pantalla>
      <View style={estilos.encabezado}>
        <Text style={estilos.lema}>Ponte Pilas.</Text>
        <Text style={estilos.subtitulo}>Descubre si el precio que te piden es justo.</Text>
      </View>

      <SelectorFoto
        foto={fotoEstado.foto}
        onTomar={fotoEstado.tomarFoto}
        onElegir={fotoEstado.elegirDeGaleria}
        onQuitar={fotoEstado.quitarFoto}
      />

      <CampoTexto
        control={control}
        nombre="precio"
        etiqueta="Precio que te piden (USD)"
        placeholder="Ej. 25.50"
        teclado="decimal-pad"
      />
      <CampoTexto control={control} nombre="producto" etiqueta="Producto (opcional)" placeholder="Ej. Audífonos inalámbricos" />
      <CampoTexto control={control} nombre="tienda" etiqueta="Tienda (opcional)" placeholder="Ej. Tienda del centro" />

      {error && <Aviso texto={error} tipo="alerta" />}
      {!hayClaveGemini() && <Aviso texto="Modo de prueba: los resultados son datos de ejemplo." />}

      <Boton texto="Analizar precio" onPress={enviar} cargando={cargando} />
    </Pantalla>
  );
}

const estilos = StyleSheet.create({
  encabezado: { gap: 4 },
  lema: { fontSize: 32, fontWeight: "800", color: colores.tinta },
  subtitulo: { fontSize: 17, color: colores.tinta },
});
