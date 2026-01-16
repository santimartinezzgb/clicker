# Problema: UI no se actualiza sin hover

## Descripción del Problema

La interfaz de usuario no se actualizaba automáticamente después de operaciones asíncronas (HTTP, temporizadores, eventos). Era necesario pasar el mouse por encima de elementos para forzar la actualización visual.

## Causa

Angular no detectaba automáticamente los cambios en propiedades del componente cuando:
- Se recibían respuestas HTTP (GET/POST)
- Se actualizaban valores mediante `setInterval`
- Se modificaban propiedades en eventos del mouse
- Se cambiaban estados de la aplicación

## Solución Aplicada

Se agregó `ChangeDetectorRef` y se invocó manualmente `detectChanges()` en todos los puntos críticos de actualización.

### Componentes Afectados

#### 1. `juego.ts`
```typescript
// Importar ChangeDetectorRef
import { ChangeDetectorRef } from '@angular/core';

// Inyectar en constructor
constructor(private cdr: ChangeDetectorRef) { }

// Invocar después de cada cambio importante
this.cdr.detectChanges();
```

**Puntos de actualización:**
- `guardarPartida()`: Después de recibir respuesta HTTP
- `cancelarGuardar()`: Al cambiar estados
- `finalizarPartida()`: Al mostrar modal de guardar
- `activarPartida()`: Al reiniciar marcadores
- `onMouseEnterSalir()` / `onMouseLeaveSalir()`: Al cambiar iconos

#### 2. `clasificacion.ts`
```typescript
// Mismo patrón aplicado
obtenerPuntuaciones(): void {
    this.http.get<Puntuacion[]>('...').subscribe({
        next: (data) => {
            this.puntuaciones = data;
            this.cargando = false;
            this.cdr.detectChanges(); // ← Clave
        }
    });
}
```

#### 3. `inicio.ts`
```typescript
// Aplicado en eventos del mouse
onMouseEnterSalir() {
    this.iconoPuerta = '/iconoPuertaAbierta.svg';
    this.cdr.detectChanges();
}
```

## Resultado

La UI ahora se actualiza instantáneamente sin necesidad de interacción adicional del usuario. Los cambios se reflejan inmediatamente después de:
- Guardar puntuaciones
- Cargar clasificaciones
- Finalizar partidas
- Cambiar iconos/estados

## Fecha de Resolución
16 de enero de 2026
