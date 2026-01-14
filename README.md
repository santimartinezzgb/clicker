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

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
