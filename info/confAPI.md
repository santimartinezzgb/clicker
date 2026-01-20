# Configuración y Funcionamiento de la API

Esta documentación detalla el funcionamiento técnico de la API del proyecto Clicker, encargada de la persistencia de puntuaciones.

## Resumen Tecnológico

La API está construida con **Node.js** y **Express.js**, utilizando **SQLite3** como sistema de base de datos ligero y persistente.

- **Servidor**: Express.js
- **Base de Datos**: SQLite3
- **Middleware**: 
  - `cors`: Permite peticiones desde el frontend (Angular).
  - `body-parser`: Maneja el parseo de JSON en las peticiones POST.

## Base de Datos

El archivo de base de datos se encuentra en `api/puntuaciones.db`.

### Esquema de la Tabla `puntuaciones`

| Campo | Tipo | Descripción |
| :--- | :--- | :--- |
| `id` | INTEGER | Clave primaria, autoincremental. |
| `nombre` | TEXT | Nombre del jugador (no nulo). |
| `puntos` | INTEGER | Puntuación obtenida (no nulo). |

La tabla se crea automáticamente al iniciar el servidor si no existe.

## Endpoints de la API

Base URL: `http://localhost:4000`

### 1. Obtener Puntuaciones (Top 10)
- **Ruta**: `/api/puntuaciones`
- **Método**: `GET`
- **Descripción**: Recupera las 10 mejores puntuaciones ordenadas de mayor a menor.
- **Respuesta Excitosa**: `200 OK` con un array de objetos.
  ```json
  [
    { "id": 1, "nombre": "Jugador1", "puntos": 150 },
    ...
  ]
  ```

### 2. Guardar Puntuación
- **Ruta**: `/api/puntuaciones`
- **Método**: `POST`
- **Descripción**: Guarda una nueva puntuación en la base de datos.
- **Cuerpo de la Petición**:
  ```json
  {
    "nombre": "String",
    "puntos": Number
  }
  ```
- **Respuesta**: `200 OK` con el objeto creado incluyendo el `id`.

### 3. Eliminar Puntuación
- **Ruta**: `/api/puntuaciones/:id`
- **Método**: `DELETE`
- **Descripción**: Elimina un registro específico mediante su ID.
- **Respuesta**: `200 OK` con mensaje de confirmación.

## Configuración y Ejecución

### Puerto
El servidor escucha por defecto en el puerto **4000**.

### Comandos de Inicio
Desde el directorio raíz:
- Iniciar solo la API: `npm run server` (Ejecuta `node api/server.js`)
- Iniciar todo el proyecto (Angular + Electron + API): `npm run start-all` (Ejecuta `start.sh`)

## Persistencia y Seguridad
- La conexión a la base de datos se cierra limpiamente al recibir una señal `SIGINT` (Ctrl+C).
- Los errores de la base de datos se capturan y se devuelven como respuestas JSON con código de error apropiado.
