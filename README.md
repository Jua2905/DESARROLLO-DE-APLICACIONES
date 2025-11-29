# EcommerceApp

Aplicación móvil de ecommerce desarrollada con React Native.

## Características

- Lista optimizada de productos (FlatList para rendimiento)
- Componentes reutilizables (cards, botones, inputs)
- Navegación entre pantallas (React Navigation: Stack y Tabs)
- Manejo de estado global con Redux Toolkit (slices: productos, usuario, carrito)
- Conexión con Firebase (Realtime Database y Authentication)
- Persistencia offline con SQLite (productos y carrito)
- Acceso a la ubicación del dispositivo (expo-location) o cámara (expo-camera)
- Sincronización offline entre Firebase y SQLite
- Documentación y estructura clara
- Opcional: compilación APK para Android

## Estructura del proyecto

```
src/
  components/
  screens/
  navigation/
  redux/
  services/
  utils/
```

## Instalación

1. Clona el repositorio  
   `git clone <URL_DEL_REPOSITORIO>`
2. Instala dependencias  
   `npm install`
3. Configura Firebase en `src/services/firebase.js`
4. Ejecuta la app  
   `npx react-native run-android` o `npx react-native run-ios`
5. Si usas cámara, instala expo-camera y solicita permisos en tu pantalla principal.
6. Inicializa las tablas de SQLite ejecutando el siguiente ejemplo en `src/utils/sqlite.js`:

```js
// Ejemplo de inicialización de tablas
db.transaction(tx => {
  tx.executeSql(
    'CREATE TABLE IF NOT EXISTS productos (id INTEGER PRIMARY KEY NOT NULL, nombre TEXT, precio REAL);'
  );
  tx.executeSql(
    'CREATE TABLE IF NOT EXISTS carrito (id INTEGER PRIMARY KEY NOT NULL, productoId INTEGER, cantidad INTEGER);'
  );
});
```

## Sincronización offline

La app sincroniza los datos entre Firebase y SQLite. Cuando hay conexión, los datos se actualizan en Firebase y localmente en SQLite. Si no hay conexión, los cambios se guardan en SQLite y se sincronizan cuando vuelve la conectividad.

## Permisos

La app solicita permisos de ubicación y/o cámara según la funcionalidad que elijas.

Ejemplo para solicitar permisos de ubicación:

```js
import * as Location from 'expo-location';
let { status } = await Location.requestForegroundPermissionsAsync();
```

## Dependencias principales

- react-native
- @reduxjs/toolkit
- react-redux
- @react-navigation/native
- firebase
- expo-sqlite
- expo-location
- expo-camera

## Autor

Juan Manuel Berdun

## Notas adicionales

- Puedes compilar la app en formato APK usando `expo build:android` o el flujo nativo de React Native.
- La navegación está implementada con Stack y Tabs para facilitar el acceso a productos, carrito y perfil.
- Los slices de Redux están en `src/redux` y permiten manejar productos, usuario y carrito de forma global.
- Si tienes dudas o problemas, revisa la documentación oficial de cada dependencia.

