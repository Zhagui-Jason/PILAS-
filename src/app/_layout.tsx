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
