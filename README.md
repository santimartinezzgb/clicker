# Clicker

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.0.5.

## Iniciar la aplicación completa

Para iniciar la API, Angular y Electron con un solo comando:

```bash
npm run start-all
```

O directamente:

```bash
./start.sh
```

Este comando iniciará:
- Servidor API (Express + SQLite) en el puerto 4000
- Angular en modo desarrollo en http://localhost:4200
- Electron con la aplicación de escritorio

Para detener todos los procesos, presiona `Ctrl+C`.

## Comandos individuales

### Iniciar solo la API

```bash
npm run server
```

### Iniciar solo Angular

```bash
ng serve
```

### Iniciar solo Electron (requiere Angular corriendo)

```bash
npm run electron-dev
```

## API Endpoints

La API expone los siguientes endpoints para gestionar puntuaciones:

- `GET /api/puntuaciones` - Obtener todas las puntuaciones ordenadas por puntos
- `POST /api/puntuaciones` - Guardar nueva puntuación (body: `{nombre, puntos}`)
- `DELETE /api/puntuaciones/:id` - Eliminar puntuación por ID
