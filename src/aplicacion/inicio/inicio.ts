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
    iconoPuerta: string = '/iconoPuertaCerrada.svg';

    constructor(private router: Router, private cdr: ChangeDetectorRef) { }

    navigateToMenu() {
        this.router.navigate(['/menu']);
    }

    onMouseEnterSalir() {
        this.iconoPuerta = '/iconoPuertaAbierta.svg';
        this.cdr.detectChanges();
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = '/iconoPuertaCerrada.svg';
        this.cdr.detectChanges();
    }

    exitApp() {
        console.log('Exiting app...');
        window.close();
    }
}
