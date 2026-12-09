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
