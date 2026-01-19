import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Puntuacion {
    id: number;
    nombre: string;
    puntos: number;
    foto?: string;
}

@Component({
    selector: 'app-clasificacion',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './clasificacion.html',
    styleUrls: ['./clasificacion.css']
})
export class ClasificacionComponent implements OnInit {

    puntuaciones: Puntuacion[] = [];
    cargando: boolean = true;
    iconoPuerta = '/iconoPuertaCerrada.svg';
    API_URL = 'https://thesimpsonsapi.com/api';

    constructor(private router: Router, private http: HttpClient, private cdr: ChangeDetectorRef) { }

    ngOnInit(): void {
        this.obtenerPuntuaciones();
    }

    obtenerPuntuaciones(): void {
        this.cargando = true;

        this.http.get<Puntuacion[]>('http://localhost:4000/api/puntuaciones').subscribe({
            next: async (data) => {
                this.puntuaciones = data;
                await this.cargarFotosSimpson();
                this.cargando = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Error al obtener puntuaciones', err);
                this.cargando = false;
                this.cdr.detectChanges();
            }
        });
    }

    obtenerFotoRandom(): number {
        const randomId = Math.floor(Math.random() * 50) + 1;
        return randomId;
    }

    async cargarFotosSimpson(): Promise<void> {


        for (let i = 0; i < this.puntuaciones.length; i++) {
            try {
                const characterId = this.obtenerFotoRandom();
                this.puntuaciones[i].foto = await this.obtenerFotoSimpson(characterId);
            } catch (err) {
                console.error('Error al obtener foto de Simpson', err);
                this.puntuaciones[i].foto = '';
            }
            this.cdr.detectChanges();
        }
    }

    obtenerFotoSimpson = (characterId: number) => fetch(`${this.API_URL}/characters/${characterId}`)
        .then(response => response.json())
        .then(character => {
            return `https://cdn.thesimpsonsapi.com/500${character.portrait_path}`;
        });


    navigateBack(): void {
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
        this.router.navigate(['/menu']);
    }

}
