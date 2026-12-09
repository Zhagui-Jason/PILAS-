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
