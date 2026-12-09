This file is a merged representation of the entire codebase, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of the entire repository's contents.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
````
assets/
  expo.icon/
    Assets/
      expo-symbol 2.svg
      grid.png
    icon.json
  images/
    android-icon-background.png
    android-icon-foreground.png
    android-icon-monochrome.png
    favicon.png
    icon.png
    splash-icon.png
src/
  app/
    _layout.tsx
    index.tsx
    resultado.tsx
  components/
    Aviso.tsx
    Boton.tsx
    CampoTexto.tsx
    Pantalla.tsx
    ReferenciasAmazon.tsx
    SelectorFoto.tsx
    Semaforo.tsx
    Tarjeta.tsx
  hooks/
    useAnalisis.ts
    useConsultaForm.ts
    useFoto.ts
  utils/
    amazon.ts
    analisis.ts
    colores.ts
    config.ts
    consulta.ts
    gemini.ts
    mock.ts
    prompt.ts
    semaforo.ts
    ultimoVeredicto.ts
    veredicto.ts
.env.example
.gitignore
AGENTS.md
app.json
LICENSE
package.json
README.md
tsconfig.json
````

# Files

## File: assets/expo.icon/Assets/expo-symbol 2.svg
````xml
<svg width="652" height="606" viewBox="0 0 652 606" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M353.554 0H298.446C273.006 0 249.684 14.6347 237.962 37.9539L4.37994 502.646C-1.04325 513.435 -1.45067 526.178 3.2716 537.313L22.6123 582.918C34.6475 611.297 72.5404 614.156 88.4414 587.885L309.863 222.063C313.34 216.317 319.439 212.826 326 212.826C332.561 212.826 338.659 216.317 342.137 222.063L563.559 587.885C579.46 614.156 617.352 611.297 629.388 582.918L648.728 537.313C653.451 526.178 653.043 513.435 647.62 502.646L414.038 37.9539C402.316 14.6347 378.994 0 353.554 0Z" fill="white"/>
</svg>
````

## File: assets/expo.icon/icon.json
````json
{
  "fill" : {
    "automatic-gradient" : "extended-srgb:0.00000,0.47843,1.00000,1.00000"
  },
  "groups" : [
    {
      "layers" : [
        {
          "image-name" : "expo-symbol 2.svg",
          "name" : "expo-symbol 2",
          "position" : {
            "scale" : 1,
            "translation-in-points" : [
              1.1008400065293245e-05,
              -16.046875
            ]
          }
        },
        {
          "image-name" : "grid.png",
          "name" : "grid"
        }
      ],
      "shadow" : {
        "kind" : "neutral",
        "opacity" : 0.5
      },
      "translucency" : {
        "enabled" : true,
        "value" : 0.5
      }
    }
  ],
  "supported-platforms" : {
    "circles" : [
      "watchOS"
    ],
    "squares" : "shared"
  }
}
````

## File: src/components/Aviso.tsx
````typescript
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
````

## File: src/components/Boton.tsx
````typescript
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
````

## File: src/components/CampoTexto.tsx
````typescript
import { Controller, type Control, type FieldPath, type FieldValues } from "react-hook-form";
import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions } from "react-native";
import { colores, conOpacidad } from "@/utils/colores";

type Props<T extends FieldValues> = {
  control: Control<T>;
  nombre: FieldPath<T>;
  etiqueta: string;
  placeholder?: string;
  teclado?: KeyboardTypeOptions;
};

// Campo de texto conectado a React Hook Form. Muestra el error de Zod debajo.
export function CampoTexto<T extends FieldValues>(props: Props<T>) {
  const { control, nombre, etiqueta, placeholder, teclado } = props;
  return (
    <Controller
      control={control}
      name={nombre}
      render={({ field, fieldState }) => (
        <View style={estilos.contenedor}>
          <Text style={estilos.etiqueta}>{etiqueta}</Text>
          <TextInput
            style={[estilos.input, fieldState.error && estilos.inputError]}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder={placeholder}
            placeholderTextColor={conOpacidad(colores.tinta, 0.4)}
            keyboardType={teclado}
          />
          {fieldState.error && <Text style={estilos.error}>{fieldState.error.message}</Text>}
        </View>
      )}
    />
  );
}

const estilos = StyleSheet.create({
  contenedor: { gap: 6 },
  etiqueta: { fontSize: 15, fontWeight: "600", color: colores.tinta },
  input: {
    minHeight: 50,
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 17,
    color: colores.tinta,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: conOpacidad(colores.tinta, 0.2),
  },
  inputError: { borderColor: colores.coral },
  error: { fontSize: 14, color: colores.tinta, fontWeight: "600" },
});
````

## File: src/components/Pantalla.tsx
````typescript
import type { ReactNode } from "react";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colores } from "@/utils/colores";

// Contenedor común: fondo crema, márgenes y scroll.
export function Pantalla({ children }: { children: ReactNode }) {
  return (
    <SafeAreaView style={estilos.fondo} edges={["bottom"]}>
      <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  fondo: { flex: 1, backgroundColor: colores.crema },
  contenido: { padding: 20, gap: 18, paddingBottom: 40 },
});
````

## File: src/components/ReferenciasAmazon.tsx
````typescript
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
````

## File: src/components/SelectorFoto.tsx
````typescript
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
````

## File: src/components/Semaforo.tsx
````typescript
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
````

## File: src/components/Tarjeta.tsx
````typescript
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
````

## File: src/hooks/useConsultaForm.ts
````typescript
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
````

## File: src/hooks/useFoto.ts
````typescript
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
````

## File: src/utils/analisis.ts
````typescript
import { buscarEnAmazon } from "./amazon";
import { hayClaveGemini } from "./config";
import type { Consulta } from "./consulta";
import { identificarProducto, pedirJsonAGemini } from "./gemini";
import { veredictoDePrueba } from "./mock";
import { armarPrompt, promptIdentificar } from "./prompt";
import { validarVeredicto, type Veredicto } from "./veredicto";

// Flujo completo:
// 1. Saber qué producto es (texto de la persona o Gemini mirando la foto).
// 2. Buscar precios de referencia en Amazon.
// 3. Gemini junta todo y devuelve el veredicto, que se valida con Zod.
// Sin clave de Gemini se usan datos de prueba. Sin clave de Amazon, Gemini estima solo.
export async function analizarPrecio(consulta: Consulta): Promise<Veredicto> {
  if (!hayClaveGemini()) return veredictoDePrueba(consulta);

  const termino = await terminoDeBusqueda(consulta);
  const referencias = await buscarEnAmazon(termino);
  const respuesta = await pedirJsonAGemini(armarPrompt(consulta, referencias), consulta.foto);
  const veredicto = validarVeredicto(respuesta);
  return { ...veredicto, referencias };
}

async function terminoDeBusqueda(consulta: Consulta): Promise<string> {
  if (consulta.producto) return consulta.producto;
  if (!consulta.foto) return "";
  try {
    return await identificarProducto(promptIdentificar, consulta.foto);
  } catch {
    return "";
  }
}
````

## File: src/utils/colores.ts
````typescript
// Paleta de Pilas: solo 3 colores. Las variaciones se hacen con opacidad.
export const colores = {
  tinta: "#0F4C5C",
  crema: "#FFF6E9",
  coral: "#FF8A6B",
} as const;

// Agrega opacidad (0 a 1) a un color hex de 6 dígitos.
export function conOpacidad(hex: string, opacidad: number): string {
  const alfa = Math.round(Math.min(Math.max(opacidad, 0), 1) * 255);
  return `${hex}${alfa.toString(16).padStart(2, "0")}`;
}
````

## File: src/utils/consulta.ts
````typescript
import { z } from "zod";

// Datos que escribe la persona en el formulario.
export const consultaSchema = z.object({
  precio: z
    .string()
    .trim()
    .min(1, "Escribe el precio que te piden.")
    .regex(/^\d+([.,]\d{1,2})?$/, "Usa solo números, por ejemplo 25.50.")
    .refine((valor) => aNumero(valor) > 0, "El precio debe ser mayor que 0."),
  producto: z.string().trim().max(80, "Máximo 80 caracteres."),
  tienda: z.string().trim().max(60, "Máximo 60 caracteres."),
});

export type ConsultaFormulario = z.infer<typeof consultaSchema>;

export const consultaInicial: ConsultaFormulario = {
  precio: "",
  producto: "",
  tienda: "",
};

// Foto elegida por la persona, lista para enviar a la IA.
export type Foto = {
  uri: string;
  base64: string;
  mimeType: string;
};

// Todo lo que necesita el análisis.
export type Consulta = {
  precio: number;
  producto?: string;
  tienda?: string;
  foto?: Foto;
};

export function aNumero(valor: string): number {
  return Number(valor.replace(",", "."));
}

export function armarConsulta(datos: ConsultaFormulario, foto: Foto | null): Consulta {
  return {
    precio: aNumero(datos.precio),
    producto: datos.producto || undefined,
    tienda: datos.tienda || undefined,
    foto: foto ?? undefined,
  };
}
````

## File: src/utils/semaforo.ts
````typescript
import { colores, conOpacidad } from "./colores";
import type { Confianza, NivelPrecio } from "./veredicto";

// Sin rojo, amarillo ni verde: cada nivel se distingue por tono, icono y texto.
type EstiloNivel = {
  titulo: string;
  icono: string;
  descripcion: string;
  fondo: string;
  texto: string;
};

export const estiloPorNivel: Record<NivelPrecio, EstiloNivel> = {
  buen_precio: {
    titulo: "Buen precio",
    icono: "★",
    descripcion: "Está por debajo de lo normal. ¡Aprovecha!",
    fondo: colores.tinta,
    texto: colores.crema,
  },
  precio_justo: {
    titulo: "Precio justo",
    icono: "✓",
    descripcion: "Está dentro de lo que suele costar.",
    fondo: conOpacidad(colores.tinta, 0.15),
    texto: colores.tinta,
  },
  caro: {
    titulo: "Caro",
    icono: "↑",
    descripcion: "Está por encima de lo normal. Compara antes de pagar.",
    fondo: conOpacidad(colores.coral, 0.35),
    texto: colores.tinta,
  },
  sospechoso: {
    titulo: "Sospechoso",
    icono: "!",
    descripcion: "Hay señales de engaño. ¡Pilas!",
    fondo: colores.coral,
    texto: colores.tinta,
  },
};

export const textoConfianza: Record<Confianza, string> = {
  alta: "Confianza alta",
  media: "Confianza media",
  baja: "Confianza baja",
};

export function formatearPrecio(valor: number, moneda = "USD"): string {
  return `${moneda === "USD" ? "$" : `${moneda} `}${valor.toFixed(2)}`;
}
````

## File: src/utils/ultimoVeredicto.ts
````typescript
import type { Veredicto } from "./veredicto";

// Guarda el último veredicto para pasarlo de la pantalla de consulta a la de resultado
// sin meter todo el JSON en la URL.
let ultimo: Veredicto | null = null;

export function guardarVeredicto(veredicto: Veredicto): void {
  ultimo = veredicto;
}

export function leerVeredicto(): Veredicto | null {
  return ultimo;
}
````

## File: AGENTS.md
````markdown
This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
````

## File: app.json
````json
{
  "expo": {
    "name": "PILAS-",
    "slug": "PILAS-",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/images/icon.png",
    "scheme": "pilas",
    "userInterfaceStyle": "automatic",
    "ios": {
      "icon": "./assets/expo.icon"
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/images/android-icon-foreground.png",
        "backgroundImage": "./assets/images/android-icon-background.png",
        "monochromeImage": "./assets/images/android-icon-monochrome.png"
      },
      "predictiveBackGestureEnabled": false
    },
    "web": {
      "output": "server",
      "favicon": "./assets/images/favicon.png"
    },
    "plugins": [
      "expo-router",
      [
        "expo-splash-screen",
        {
          "backgroundColor": "#208AEF",
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 76
        }
      ]
    ],
    "experiments": {
      "typedRoutes": true,
      "reactCompiler": true
    }
  }
}
````

## File: LICENSE
````
The MIT License (MIT)

Copyright (c) 2015-present 650 Industries, Inc. (aka Expo)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
````

## File: tsconfig.json
````json
{
  "extends": "expo/tsconfig.base",
  "compilerOptions": {
    "strict": true,
    "paths": {
      "@/*": [
        "./src/*"
      ],
      "@/assets/*": [
        "./assets/*"
      ]
    }
  },
  "include": [
    "**/*.ts",
    "**/*.tsx",
    ".expo/types/**/*.ts",
    "expo-env.d.ts"
  ]
}
````

## File: src/app/_layout.tsx
````typescript
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { colores } from "@/utils/colores";

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colores.crema },
          headerTintColor: colores.tinta,
          headerTitleStyle: { fontWeight: "700" },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colores.crema },
        }}
      >
        <Stack.Screen name="index" options={{ title: "Pilas" }} />
        <Stack.Screen name="resultado" options={{ title: "Veredicto" }} />
      </Stack>
    </>
  );
}
````

## File: src/app/resultado.tsx
````typescript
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
````

## File: src/hooks/useAnalisis.ts
````typescript
import { useState } from "react";
import type { Consulta } from "@/utils/consulta";
import { analizarPrecio } from "@/utils/analisis";
import type { Veredicto } from "@/utils/veredicto";

// Llama al análisis y guarda el estado de carga y de error.
export function useAnalisis() {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function analizar(consulta: Consulta): Promise<Veredicto | null> {
    setCargando(true);
    setError(null);
    try {
      return await analizarPrecio(consulta);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Algo salió mal. Intenta otra vez.");
      return null;
    } finally {
      setCargando(false);
    }
  }

  return { analizar, cargando, error };
}
````

## File: src/utils/amazon.ts
````typescript
import { z } from "zod";
import { claves, hayClaveAmazon, DOMINIO_AMAZON } from "./config";
import type { Referencia } from "./veredicto";

// SerpApi, motor de Amazon: https://serpapi.com/amazon-search-api
const URL_BUSQUEDA = "https://serpapi.com/search.json";
const MAXIMO_REFERENCIAS = 5;

// Solo los campos que usamos; el resto de la respuesta se ignora.
const productoSchema = z.object({
  title: z.string(),
  link: z.string().nullish(),
  price: z.string().nullish(),
  extracted_price: z.number().nullish(),
});

const respuestaSchema = z.object({
  organic_results: z.array(z.unknown()).default([]),
});

// Busca el producto en Amazon y devuelve precios de referencia.
// Si no hay clave o algo falla, devuelve una lista vacía para que el análisis siga.
export async function buscarEnAmazon(termino: string): Promise<Referencia[]> {
  if (!hayClaveAmazon() || !termino.trim()) return [];
  try {
    const parametros = new URLSearchParams({
      engine: "amazon",
      k: termino,
      amazon_domain: DOMINIO_AMAZON,
      api_key: claves.amazon,
    });
    const respuesta = await fetch(`${URL_BUSQUEDA}?${parametros}`);
    if (!respuesta.ok) return [];

    const cuerpo = respuestaSchema.safeParse(await respuesta.json());
    if (!cuerpo.success) return [];
    return cuerpo.data.organic_results
      .map(aReferencia)
      .filter((r): r is Referencia => r !== null)
      .slice(0, MAXIMO_REFERENCIAS);
  } catch {
    return [];
  }
}

function aReferencia(dato: unknown): Referencia | null {
  const producto = productoSchema.safeParse(dato);
  if (!producto.success) return null;
  const precio = producto.data.extracted_price ?? leerPrecio(producto.data.price);
  if (!precio || precio <= 0) return null;
  return {
    titulo: producto.data.title,
    precio,
    moneda: "USD",
    url: producto.data.link ?? undefined,
  };
}

// Convierte "$1,154.50" en 1154.5.
function leerPrecio(texto: string | null | undefined): number | null {
  if (!texto) return null;
  const numero = Number(texto.replace(/[^0-9.]/g, ""));
  return Number.isFinite(numero) && numero > 0 ? numero : null;
}
````

## File: src/utils/config.ts
````typescript
// Claves leídas del archivo .env (ver .env.example en la raíz del proyecto).
// Expo solo reemplaza las variables si se escriben completas: process.env.EXPO_PUBLIC_...
export const claves = {
  gemini: process.env.EXPO_PUBLIC_GEMINI_API_KEY ?? "",
  amazon: process.env.EXPO_PUBLIC_AMAZON_API_KEY ?? "",
};

export function hayClaveGemini(): boolean {
  return claves.gemini.trim().length > 0;
}

export function hayClaveAmazon(): boolean {
  return claves.amazon.trim().length > 0;
}

// Modelo de Gemini y tienda de Amazon que se consulta (amazon.com = Estados Unidos).
export const MODELO_GEMINI = "gemini-3.8-flash";
export const DOMINIO_AMAZON = "amazon.com";
````

## File: src/utils/gemini.ts
````typescript
import { z } from "zod";
import { claves, MODELO_GEMINI } from "./config";
import type { Foto } from "./consulta";

const URL_BASE = "https://generativelanguage.googleapis.com/v1beta/models";

// Envía un prompt (y opcionalmente una foto) a Gemini y devuelve el JSON que responde.
export async function pedirJsonAGemini(prompt: string, foto?: Foto): Promise<unknown> {
  const partes: object[] = [{ text: prompt }];
  if (foto) {
    partes.push({ inline_data: { mime_type: foto.mimeType, data: foto.base64 } });
  }

  const respuesta = await fetch(`${URL_BASE}/${MODELO_GEMINI}:generateContent`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": claves.gemini },
    body: JSON.stringify({
      contents: [{ parts: partes }],
      generationConfig: { responseMimeType: "application/json" },
    }),
  });

  if (!respuesta.ok) {
    throw new Error(mensajeDeError(respuesta.status));
  }

  const cuerpo = await respuesta.json();
  const texto: unknown = cuerpo?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (typeof texto !== "string") {
    throw new Error("Gemini no devolvió una respuesta.");
  }
  try {
    return JSON.parse(texto);
  } catch {
    throw new Error("Gemini respondió en un formato que no entendemos.");
  }
}

const identificacionSchema = z.object({ busqueda: z.string() });

// Pide a Gemini solo el nombre del producto de la foto, para buscarlo en Amazon.
export async function identificarProducto(prompt: string, foto: Foto): Promise<string> {
  const datos = identificacionSchema.safeParse(await pedirJsonAGemini(prompt, foto));
  return datos.success ? datos.data.busqueda : "";
}

function mensajeDeError(estado: number): string {
  if (estado === 400 || estado === 403) return "La API key de Gemini no es válida. Revisa tu archivo .env.";
  if (estado === 404) return "El modelo de Gemini no existe. Revisa MODELO_GEMINI en utils/config.ts.";
  if (estado === 429) return "Se acabó el límite de Gemini por ahora. Intenta en un minuto.";
  return `Gemini respondió con un error (${estado}).`;
}
````

## File: src/utils/mock.ts
````typescript
import type { Consulta } from "./consulta";
import type { NivelPrecio, Veredicto } from "./veredicto";

// Veredicto de ejemplo para usar la app sin API key.
// Calcula el nivel comparando el precio con un rango inventado.
export async function veredictoDePrueba(consulta: Consulta): Promise<Veredicto> {
  await new Promise((resolver) => setTimeout(resolver, 1200));

  const minimo = 20;
  const maximo = 35;
  const precio = consulta.precio;
  const nivel = nivelPorPrecio(precio, minimo, maximo);

  return {
    producto: consulta.producto ?? "Producto de ejemplo",
    nivel,
    puntaje: puntajePorNivel[nivel],
    rango: { minimo, maximo, moneda: "USD" },
    confianza: "baja",
    senales:
      nivel === "sospechoso"
        ? ["El precio es mucho más bajo de lo normal: podría ser falso o usado."]
        : nivel === "caro"
          ? ["El descuento anunciado podría partir de un precio inflado."]
          : [],
    alternativas: ["Compara en 2 o 3 tiendas antes de pagar.", "Busca la versión genérica."],
    consejo: "Estos son datos de prueba: todavía no hay API key de Gemini.",
    referencias: [],
  };
}

function nivelPorPrecio(precio: number, minimo: number, maximo: number): NivelPrecio {
  if (precio < minimo * 0.5) return "sospechoso";
  if (precio < minimo) return "buen_precio";
  if (precio <= maximo) return "precio_justo";
  return "caro";
}

const puntajePorNivel: Record<NivelPrecio, number> = {
  buen_precio: 90,
  precio_justo: 70,
  caro: 35,
  sospechoso: 15,
};
````

## File: src/utils/prompt.ts
````typescript
import type { Consulta } from "./consulta";
import type { Referencia } from "./veredicto";

// Paso 1: identificar el producto de la foto para buscarlo en Amazon.
export const promptIdentificar = `Mira la foto e identifica el producto principal.
Responde SOLO con un JSON: { "busqueda": "marca y modelo o nombre corto en inglés" }`;

// Paso 2: instrucciones para el veredicto. Pide un JSON con el formato de utils/veredicto.ts.
export function armarPrompt(consulta: Consulta, referencias: Referencia[]): string {
  const datos = [
    `Precio que piden: ${consulta.precio} USD`,
    consulta.producto ? `Producto según la persona: ${consulta.producto}` : "",
    consulta.tienda ? `Tienda: ${consulta.tienda}` : "",
    consulta.foto ? "Se adjunta una foto del producto u oferta." : "No hay foto.",
  ].filter(Boolean);

  return `Eres Pilas, un asistente que protege el bolsillo de personas en Ecuador.
Analiza el producto y di si el precio es razonable. Detecta señales de engaño
(precios tachados inflados, descuentos exagerados, urgencia falsa, vendedor sin garantía).
Si no estás seguro, baja la confianza. No inventes precios exactos: da un rango.

${datos.join("\n")}

${textoReferencias(referencias)}

Responde SOLO con un JSON con esta forma exacta:
{
  "producto": "nombre corto del producto",
  "nivel": "buen_precio" | "precio_justo" | "caro" | "sospechoso",
  "puntaje": número entero de 0 a 100 (100 = excelente compra),
  "rango": { "minimo": número, "maximo": número, "moneda": "USD" },
  "confianza": "alta" | "media" | "baja",
  "senales": ["señal de engaño detectada", ...],
  "alternativas": ["alternativa concreta", ...],
  "consejo": "un consejo breve y concreto en español"
}`;
}

function textoReferencias(referencias: Referencia[]): string {
  if (referencias.length === 0) {
    return "No hay precios de referencia: estima el rango y usa confianza media o baja.";
  }
  const lineas = referencias.map((r) => `- ${r.titulo}: ${r.precio} ${r.moneda}`);
  return `Precios de referencia en Amazon (pueden no incluir envío ni impuestos a Ecuador;
algunos pueden ser otro producto, ignóralos si no coinciden):
${lineas.join("\n")}`;
}
````

## File: src/utils/veredicto.ts
````typescript
import { z } from "zod";

// Contrato del veredicto: lo produce el análisis y lo muestra la pantalla de resultado.
// Cambiarlo requiere avisar al equipo.
export const nivelesPrecio = ["buen_precio", "precio_justo", "caro", "sospechoso"] as const;

// Precio real encontrado en Amazon (lo agrega la app, no la IA).
export const referenciaSchema = z.object({
  titulo: z.string(),
  precio: z.number().positive(),
  moneda: z.string(),
  url: z.string().optional(),
});

export const veredictoSchema = z.object({
  producto: z.string().min(1),
  nivel: z.enum(nivelesPrecio),
  puntaje: z.number().int().min(0).max(100),
  rango: z.object({
    minimo: z.number().nonnegative(),
    maximo: z.number().nonnegative(),
    moneda: z.string().min(1),
  }),
  confianza: z.enum(["alta", "media", "baja"]),
  senales: z.array(z.string()),
  alternativas: z.array(z.string()),
  consejo: z.string().min(1),
  referencias: z.array(referenciaSchema).default([]),
});

export type Veredicto = z.infer<typeof veredictoSchema>;
export type Referencia = z.infer<typeof referenciaSchema>;
export type NivelPrecio = Veredicto["nivel"];
export type Confianza = Veredicto["confianza"];

// Valida datos desconocidos (por ejemplo, la respuesta de la IA).
export function validarVeredicto(datos: unknown): Veredicto {
  const resultado = veredictoSchema.safeParse(datos);
  if (!resultado.success) {
    throw new Error("La respuesta de la IA no tiene el formato esperado.");
  }
  return resultado.data;
}
````

## File: .gitignore
````
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files

# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# local env files (API keys). Copia .env.example como .env
.env
.env*.local
!.env.example

# typescript
*.tsbuildinfo

example

# generated native folders
/ios
/android
````

## File: src/app/index.tsx
````typescript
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
````

## File: .env.example
````
# Copia este archivo como .env (sin .example) y pon tus claves.
# El archivo .env NO se sube a GitHub (está en .gitignore).
# Después de cambiarlo, reinicia con: npx expo start --clear

# Gemini (Google AI Studio): https://aistudio.google.com/apikey
EXPO_PUBLIC_GEMINI_API_KEY= 

# Precios de Amazon con SerpApi: https://serpapi.com/manage-api-key
EXPO_PUBLIC_AMAZON_API_KEY=
````

## File: package.json
````json
{
  "name": "pilas-",
  "version": "1.0.0",
  "main": "expo-router/entry",
  "dependencies": {
    "@expo/ngrok": "^4.1.3",
    "@expo/ui": "~58.1.1",
    "@hookform/resolvers": "^7.0.12",
    "expo": "~58.1.2",
    "expo-constants": "~58.0.16",
    "expo-device": "~58.0.5",
    "expo-font": "~58.0.12",
    "expo-glass-effect": "~58.0.6",
    "expo-image": "~58.0.19",
    "expo-image-picker": "~58.0.10",
    "expo-linking": "~58.0.17",
    "expo-router": "~58.0.35",
    "expo-splash-screen": "~58.0.15",
    "expo-status-bar": "~58.0.6",
    "expo-symbols": "~58.0.5",
    "expo-system-ui": "~58.0.7",
    "expo-web-browser": "~58.1.0",
    "react": "19.3.0",
    "react-dom": "19.3.0",
    "react-hook-form": "^7.93.0",
    "react-native": "0.88.2",
    "react-native-gesture-handler": "~3.3.0",
    "react-native-reanimated": "4.7.1",
    "react-native-safe-area-context": "~5.11.1",
    "react-native-screens": "~4.31.0",
    "react-native-web": "~0.21.4",
    "react-native-worklets": "0.13.0",
    "zod": "^4.6.7"
  },
  "devDependencies": {
    "@types/react": "~19.3.0",
    "typescript": "~6.0.3"
  },
  "scripts": {
    "start": "expo start",
    "reset-project": "node ./scripts/reset-project.js",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web",
    "lint": "expo lint"
  },
  "private": true
}
````

## File: README.md
````markdown
# Pilas

> **Ponte Pilas.** Fotografía un producto, escribe el precio que te piden y Pilas te dice si es un buen precio, un precio justo, si es caro o si es sospechoso.

"Pilas" viene de la expresión ecuatoriana "¡pilas!", que significa "ponte atento".

## Ficha de entrega (avance previo a la v1.0.0)

### Integrantes

- Jason Zhagui ([@Zhagui-Jason](https://github.com/Zhagui-Jason))
- Ismael Lojano

### Nombre de la app

**Pilas**

### Problemática social que resuelve

Mucha gente paga de más porque no sabe cuánto vale de verdad un producto. Las ofertas engañosas son comunes: precios tachados inflados, descuentos exagerados, urgencia falsa ("solo hoy") y vendedores sin garantía. Comparar precios toma tiempo y no todos saben hacerlo.

Pilas ayuda a que las personas no sean engañadas ni gasten de más, sobre todo quienes son más vulnerables a estas ofertas: adultos mayores, jóvenes con poco presupuesto y personas poco familiarizadas con la tecnología. Por eso la interfaz es simple, con letra grande y de lectura rápida.

### Módulos y funcionalidades completados

| Módulo | Estado | Qué hace |
|--------|--------|----------|
| Pantalla de consulta | Completo | Foto del producto (cámara o galería), precio, producto y tienda opcionales |
| Validación del formulario | Completo | React Hook Form + Zod: precio obligatorio y mayor que 0; foto o nombre del producto |
| Análisis con Gemini (AI Studio) | Completo | Identifica el producto de la foto, detecta señales de engaño y redacta el veredicto en JSON |
| Precios de referencia de Amazon | Completo | Busca el producto en Amazon con SerpApi y pasa los precios reales a Gemini |
| Contrato del veredicto | Completo | `src/utils/veredicto.ts` valida con Zod la respuesta de la IA antes de mostrarla |
| Pantalla de resultado | Completo | Semáforo con puntaje de 0 a 100, rango de precio, confianza, precios de Amazon, señales de engaño, alternativas y consejo |
| Modo de prueba | Completo | Sin API key, la app funciona con datos de ejemplo y lo avisa en pantalla |
| Historial de consultas | Pendiente (v2.0.0) | |
| Lector de código de barras | Pendiente (v3.0.0) | |

## Tecnologías

- Expo 58 / React Native con TypeScript
- Expo Router (navegación)
- React Hook Form + Zod (formulario y validación de la respuesta de la IA)
- `useState` para el estado
- API de Gemini (Google AI Studio)
- SerpApi, motor de Amazon (precios de referencia)
- expo-image-picker (cámara y galería)

## Estructura (horizontal slicing)

```
src/
  app/          pantallas (Expo Router): index (consulta) y resultado
  components/   piezas de interfaz: Boton, CampoTexto, SelectorFoto, Semaforo, Tarjeta...
  hooks/        useFoto, useAnalisis, useConsultaForm
  utils/        veredicto (contrato Zod), gemini, amazon, analisis, prompt, colores...
```

Reglas del equipo: cada archivo de código tiene 128 líneas o menos, y la paleta usa solo 3 colores: `#0F4C5C` (tinta), `#FFF6E9` (crema) y `#FF8A6B` (coral).

## Cómo correr la app

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Copia `.env.example` como `.env` en la raíz del proyecto y pon tus claves:
   ```
   EXPO_PUBLIC_GEMINI_API_KEY=tu_clave_de_ai_studio
   EXPO_PUBLIC_AMAZON_API_KEY=tu_clave_de_serpapi
   ```
   El archivo `.env` no se sube a GitHub. Sin claves, la app funciona en modo de prueba.
3. Arranca la app y ábrela con Expo Go:
   ```bash
   npx expo start --clear
   ```

## Limitaciones

Pilas da una **segunda opinión**, no una garantía. Los precios de Amazon son una referencia: pueden no incluir envío ni impuestos a Ecuador, y el producto puede no estar en Amazon. Por eso la app recomienda comparar en 2 o 3 tiendas antes de pagar.
````
