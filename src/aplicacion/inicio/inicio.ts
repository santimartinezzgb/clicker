import { Component } from '@angular/core';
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
    iconoPuerta: string = '/iconoPuertaCerrada.svg';

    constructor(private router: Router) { }

    navigateToMenu() {
        this.router.navigate(['/menu']);
    }

    onMouseEnterSalir() {
        this.iconoPuerta = '/iconoPuertaAbierta.svg';
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = '/iconoPuertaCerrada.svg';
    }

    exitApp() {
        console.log('Exiting app...');
        window.close();
    }
}
