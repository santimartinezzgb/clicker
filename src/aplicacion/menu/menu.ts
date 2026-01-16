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

    iconoPuerta = '/iconoPuertaCerrada.svg';

    constructor(private router: Router) { }

    navigateToGame(): void {
        this.router.navigate(['/juego']);
    }

    navigateToRanking(): void {
        this.router.navigate(['/clasificacion']);
    }

    navigateBack(): void {
        this.router.navigate(['/']);
    }

    onMouseEnterSalir() {
        this.iconoPuerta = '/iconoPuertaAbierta.svg';
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = '/iconoPuertaCerrada.svg';
    }

    exitApp() {
        this.router.navigate(['/']);
    }
}
