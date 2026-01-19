# Configuración Global

Este documento explica la arquitectura, configuración y funcionamiento coordinado de los diferentes componentes que integran el proyecto Clicker.

## Arquitectura del Proyecto

El proyecto es una aplicación de escritorio híbrida que combina tres capas principales:

1.  **Frontend (Angular)**: La interfaz de usuario desarrollada con el framework Angular.
2.  **Contenedor (Electron)**: Permite ejecutar la web app de Angular como una aplicación de escritorio con acceso a recursos del sistema.
3.  **Backend/API (Node.js + Express + SQLite)**: Proporciona persistencia de datos para las puntuaciones.

## Estructura de Directorios Principal

- `api/`: Contiene el servidor de la API y la base de datos SQLite (`puntuaciones.db`).
- `src/`: Código fuente de la aplicación Angular (componentes, servicios, estilos).
- `public/`: Recursos estáticos (imágenes, iconos, SVGs).
- `info/`: Documentación técnica y procesos de desarrollo.
- `electron.js`: Configuración principal de la ventana y el ciclo de vida de Electron.
- `start.sh`: Script de automatización para el arranque de todo el ecosistema.

## Funcionamiento del Ciclo de Vida

### 1. Arranque Automatizado (`start.sh`)
El script `start.sh` coordina el encendido en el siguiente orden:
1.  **Limpieza**: Detiene procesos previos de Node, Angular o Electron para evitar conflictos de puertos.
2.  **API**: Lanza el servidor en el puerto `4000`. Verifica que responda antes de continuar.
3.  **Angular**: Inicia el servidor de desarrollo (`ng serve`) en el puerto `4200`. Realiza reintentos hasta que la web está disponible.
4.  **Electron**: Lanza la ventana de la aplicación apuntando a la URL de Angular.

### 2. Integración Electron-Angular (`electron.js`)
Electron actúa como el navegador de la aplicación:
- **Dimensiones**: La ventana se inicia configurada a `1920x1080`.
- **Modos de carga**:
    - **Desarrollo**: Carga desde `http://localhost:4200` y abre automáticamente las herramientas de desarrollador (DevTools).
    - **Producción**: Carga el archivo compilado en `dist/clicker/browser/index.html`.
- **Node Integration**: Está habilitado para permitir que el frontend interactúe con funciones de Node.js si fuera necesario.

## Configuración de Scripts (package.json)

Los comandos principales definidos son:

| Comando | Acción |
| :--- | :--- |
| `npm run start-all` | Ejecuta el script `start.sh` (arranque completo). |
| `npm run server` | Inicia únicamente la API de puntuaciones. |
| `npm run dev` | Alias para el arranque de desarrollo (si está configurado). |
| `npm run electron-dev` | Lanza Electron apuntando al servidor de Angular ya existente. |

## Interacción entre Componentes

1.  El usuario interactúa con la interfaz de **Angular**.
2.  Angular realiza peticiones HTTP a la **API** (`localhost:4000`) para leer o guardar puntuaciones.
3.  La API interactúa con **SQLite** para persistir los datos.
4.  **Electron** mantiene la ventana abierta y gestiona el cierre de todos los procesos al salir.
