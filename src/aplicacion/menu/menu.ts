import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './menu.html',
    styleUrl: './menu.css'
})
export class MenuComponent {

    // Constantes
    readonly ICONO_PUERTA_CERRADA = '/iconoPuertaCerrada.svg';
    readonly ICONO_PUERTA_ABIERTA = '/iconoPuertaAbierta.svg';
    readonly RUTA_INICIO = '/inicio';
    readonly RUTA_JUEGO = '/juego';
    readonly RUTA_CLASIFICACION = '/clasificacion';

    // Variables
    iconoPuerta = this.ICONO_PUERTA_CERRADA;

    // Constructor
    constructor(private router: Router) { }

    // Métodos
    navigateToGame(): void {
        this.router.navigate([this.RUTA_JUEGO]);
    }

    navigateToRanking(): void {
        this.router.navigate([this.RUTA_CLASIFICACION]);
    }

    onMouseEnterSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_ABIERTA;
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_CERRADA;
    }

    volverInicio() {
        this.router.navigate([this.RUTA_INICIO]);
    }
}
