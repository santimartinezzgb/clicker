# Documentación de Problema de Versión de Angular

## Problema detectado

Al ejecutar `npx ng serve`, se producía el siguiente error:
```text
Error: The current version of "@angular/build" supports Angular versions ^20.0.0,
but detected Angular version 21.0.8 instead.
Please visit the link below to find instructions on how to update Angular.
https://update.angular.dev/
```

Este error indicaba una discrepancia entre el paquete `@angular/build` (que estaba en la versión 20.x) y el núcleo de Angular (`@angular/core`) y otras dependencias que ya estaban en la versión 21.x.

## Procedimiento de solución

1. **Análisis de `package.json`**: Se comprobó que la mayoría de los paquetes de Angular estaban en la versión `^21.0.0`, pero `@angular/build` estaba bloqueado en `^20.3.14`.
2. **Actualización de dependencias**:
   - Se actualizó `@angular/build` a `^21.1.0`.
   - Para evitar conflictos de dependencias (peer dependencies), se actualizaron todos los paquetes de Angular (`@angular/core`, `@angular/common`, `@angular/cli`, etc.) a la versión `^21.1.0`.
3. **Instalación de paquetes**:
   - Se ejecutó `npm install`.
   - Debido a conflictos persistentes de resolución de dependencias entre versiones menores de Angular 21, se utilizó `npm install --legacy-peer-deps` para garantizar una instalación limpia y coherente.
4. **Verificación**:
   - Se ejecutó `npx ng serve` satisfactoriamente, confirmando que el servidor de desarrollo se inicia correctamente sin errores de versión.

## Solución final

Se sincronizaron todas las dependencias de Angular en el archivo `package.json` para utilizar la versión `^21.1.0`, asegurando la compatibilidad entre el motor de construcción (`@angular/build`) y el resto del framework.

```json
"dependencies": {
  "@angular/common": "^21.1.0",
  "@angular/compiler": "^21.1.0",
  "@angular/core": "^21.1.0",
  ...
},
"devDependencies": {
  "@angular/build": "^21.1.0",
  "@angular/cli": "^21.1.0",
  "@angular/compiler-cli": "^21.1.0",
  ...
}
```
