# TP 01 - Práctica Base de React Native (Expo SDK 54 + TypeScript)

Proyecto desarrollado para la materia **Desarrollo Mobile**, cumpliendo con todas las consignas, restricciones, criterios de aceptación y puntos bonus de los ejercicios **01-A** y **02-B**.

---

## Tecnologías y Herramientas

- **Framework**: React Native con **Expo SDK 54** (`expo@~54.0.37`)
- **Lenguaje**: TypeScript (`strict` mode)
- **Persistencia**: `@react-native-async-storage/async-storage`
- **Iconografía**: `@expo/vector-icons` (Ionicons)
- **Diseño & UX**: Guías de **UI/UX Pro Max** (Accesibilidad WCAG AAA, objetivos táctiles >= 48px, tokens de color HSL Tailored, feedback táctil hápico/visual y micro-animaciones).

---

## Ejercicios Implementados

### 01 - A: Contador + Toggle de Tema (Dificultad: Baja)

- **Consigna & Requerimientos**:
  - Contador con 3 acciones: `+1`, `Reset` y `Toggle de tema (claro/oscuro)`.
  - El tema afecta el fondo, la tipografía y la tarjeta contenedora en tiempo real.
  - Valor del contador grande y centrado.
- **Criterios de Aceptación Cumplidos**:
  - Estado inicial: `count = 0`, tema claro (`light`).
  - Tap en `+1` incrementa de a 1.
  - Tap en `Reset` vuelve a 0.
  - Tap en `Toggle` alterna entre estilos claros y oscuros de forma instantánea.
  - UI responsive con `ScrollView` adaptada a pantallas compactas (iPhone SE, Android chico).
- **Restricciones Cumplidas**:
  - Uso de `useState` para `count` y `theme`.
  - Estilos condicionados por el tema en una única pantalla dinámica.
- **Bonus Implementados**:
  - Deshabilitación de `+1` al llegar a 10 con aviso visual (`limitBadge` ámbar).
  - Hook personalizado `useThemeStyles(theme)` 100% tipado con TypeScript.
  - Componente `Pressable` interactivo con feedback visual táctil (efecto ripple en Android y active opacity/scale en iOS).

---

### 02 - B: To-Do con FlatList + Persistencia (Dificultad: Baja/Media)

- **Consigna & Requerimientos**:
  - Input para agregar tareas (texto) y listado con `FlatList`.
  - Tap para marcar/desmarcar como completada.
  - Long press para eliminar.
  - Persistencia automática en `AsyncStorage`.
  - Contador de total / completadas y selector de filtros (`Todas`, `Activas`, `Completadas`).
- **Criterios de Aceptación Cumplidos**:
  - Validación `trim()` (no permite ingresar tareas vacías ni espacios en blanco).
  - Al reiniciar la aplicación, las tareas se restauran automáticamente desde `AsyncStorage`.
  - El filtro cambia la vista sin mutar ni perder el estado de las tareas.
  - Long press elimina la tarea seleccionada.
  - Rendimiento: `keyExtractor` estable (`item.id`) sin warnings de keys.
- **Restricciones Cumplidas**:
  - Estado local en el componente (sin librerías externas de estado global como Redux/MobX).
  - Persistencia con `@react-native-async-storage/async-storage`.
- **Bonus Implementados**:
  - Confirmación de borrado con diálogo nativo `Alert.alert`.
  - Edición inline del título de la tarea (doble tap o botón de lápiz).
  - Animaciones fluidas al completar, agregar y eliminar elementos con `LayoutAnimation`.

---

## Estructura del Proyecto

```
TP1/
├── App.tsx                           # Contenedor raíz, barra de estado y tabs de navegación
├── src/
│   ├── components/
│   │   ├── AppHeader.tsx             # Header con badges de versión y botón de cambio de tema
│   │   ├── Card.tsx                  # Contenedor con variantes (elevated, outlined, subtle)
│   │   ├── CustomButton.tsx          # Pressable accesible con feedback táctil y ripple
│   │   └── TabNavigation.tsx         # Selector tipo pill para alternar entre 01-A y 02-B
│   ├── screens/
│   │   ├── CounterScreen/
│   │   │   ├── CounterScreen.tsx     # Pantalla del ejercicio 01-A
│   │   │   ├── useThemeStyles.ts     # Hook tipado de estilos dependientes del tema (Bonus)
│   │   │   └── types.ts              # Definición de tipos
│   │   └── TodoScreen/
│   │       ├── TodoScreen.tsx        # Pantalla del ejercicio 02-B
│   │       ├── TodoItem.tsx          # Item individual con tap, doble tap y long press
│   │       ├── TodoInput.tsx         # Input con validación trim y botón de envío
│   │       ├── TodoFilter.tsx        # Selector de filtros con badges de conteo
│   │       ├── TodoStats.tsx         # Estadísticas de progreso y barra porcentual
│   │       ├── storage.ts            # Capa modular de AsyncStorage
│   │       └── types.ts              # Tipos TodoItemData y TodoFilterType
│   └── styles/
│       └── theme.ts                  # Design tokens (Colores claros/oscuros, espaciados, tipografías)
```

---

## Instrucciones para Ejecutar el Proyecto

Desde la terminal en el directorio `TP1`:

1. **Iniciar servidor Expo**:

   ```bash
   npx expo start
   ```

2. **Ejecutar en la plataforma deseada**:
   - **En el Navegador Web**:
     ```bash
     npx expo start --web
     ```
     o presionar `w` en la consola de Expo.
   - **En Emulador Android**:
     ```bash
     npx expo start --android
     ```
     o presionar `a` en la consola de Expo.
   - **En Simulador iOS** (macOS):
     ```bash
     npx expo start --ios
     ```
     o presionar `i` en la consola de Expo.
   - **En Celular Físico**:
     Escanear el código QR con la aplicación **Expo Go** (disponible en Google Play Store y App Store).
