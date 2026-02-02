import { Component, ChangeDetectorRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-inicio',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './inicio.html',
    styleUrl: './inicio.css'
})
export class InicioComponent {

    // Constantes
    readonly RUTA_MENU = '/menu';
    readonly ICONO_PUERTA_CERRADA = '/iconoPuertaCerrada.svg';
    readonly ICONO_PUERTA_ABIERTA = '/iconoPuertaAbierta.svg';

    // Variables
    iconoPuerta = this.ICONO_PUERTA_CERRADA;

    // Constructor
    constructor(private router: Router, private cdr: ChangeDetectorRef) { }

    // Métodos
    navigateToMenu() {
        this.router.navigate([this.RUTA_MENU]);
    }

    onMouseEnterSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_ABIERTA;
        this.cdr.detectChanges();
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_CERRADA;
        this.cdr.detectChanges();
    }

    exitApp() {
        window.close();
    }
}
