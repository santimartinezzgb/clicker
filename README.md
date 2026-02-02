# Clicker

Proyecto desarrollado en Angular + Electron

## Iniciar la aplicación completa

Para iniciar la API, Angular y Electron con un solo comando:

```bash
npm run start-all
```

**Clicker — Aplicación de escritorio con Angular + Electron + API local**

- **Descripción breve:** Clicker es una aplicación de puntuaciones que combina una API ligera (Express + SQLite), una interfaz web en Angular y un contenedor de escritorio con Electron. Está orientada a ser simple, autocontenida y fácil de ejecutar en desarrollo.

**Introducción**:
- Esta guía rápida ayuda a un desarrollador nuevo a poner el proyecto en marcha, entender su arquitectura y ejecutar las piezas principales.

**Requisitos**:
- Node.js 18+ y npm (recomendado npm 10+).
- Git (opcional para clonar el repo).
- En Windows, PowerShell disponible (los scripts `.bat` usan comandos estándar).
- Puerto `4000` y `4200` libres para la API y Angular respectivamente.

**Tecnologías**:
- Frontend: `Angular` (framework principal).
- Backend local: `Express` + `sqlite3` (archivo `api/puntuaciones.db`).
- Desktop: `Electron` para empaquetado y ejecución como app de escritorio.

**Instalación (primera vez)**:
1. Clona el repositorio o descarga el código.
2. Desde la raíz del proyecto instala dependencias:

```bash
npm install
```

3. (Opcional) Instala `@angular/cli` globalmente si quieres usar `ng` directamente:

```bash
npm install -g @angular/cli
```

## Introducción
Clicker es una app de puntuaciones: frontend en Angular, API ligera en Express con SQLite y empaquetado con Electron.

## Requisitos
- Node.js 18+ y npm 10+.
- Puertos libres: `4000` (API) y `4200` (Angular).

## Tecnologías
- Angular
- Express
- SQLite (`sqlite3`)
- Electron

## Instalación
### Dependencias
Desde la raíz:

```bash
npm install
```

### Opcional

```bash
npm install -g @angular/cli
```

## Ejecución
### Start (todo)
Desde la raíz:

```bash
npm run start-all
# o
./scripts/start.sh
```

En Windows:

```powershell
scripts\start.bat
```

### Comandos individuales
- `npm run server` — iniciar solo la API.
- `npx ng serve` — iniciar Angular.
- `npm run electron-dev` — iniciar Electron apuntando a Angular.

## API
- `GET /api/puntuaciones`
- `POST /api/puntuaciones` (body: `{"nombre": "TuNombre", "puntos": 123}`)
- `DELETE /api/puntuaciones/:id`

## Solución de problemas
- Revisar `scripts/api.log` si la API no arranca.
- Asegurar que Electron se lanza desde la raíz (los scripts usan `cd ..`).
- Liberar o cambiar puertos 4000/4200 si están ocupados.

## Autor
Santi Martínez
