import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Puntuacion {
    id: number;
    nombre: string;
    puntos: number;
}

@Component({
    selector: 'app-clasificacion',
    standalone: true,
    imports: [CommonModule, RouterModule],
    templateUrl: './clasificacion.html',
    styleUrl: './clasificacion.css'
})
export class ClasificacionComponent implements OnInit {
    puntuaciones: Puntuacion[] = [];
    cargando: boolean = true;

    constructor(private router: Router, private http: HttpClient) { }

    ngOnInit(): void {
        this.obtenerPuntuaciones();
    }

    obtenerPuntuaciones(): void {
        this.cargando = true;
        this.http.get<Puntuacion[]>('http://localhost:4000/api/puntuaciones').subscribe({
            next: (data) => {
                this.puntuaciones = data;
                this.cargando = false;
            },
            error: (err) => {
                console.error('Error al obtener puntuaciones', err);
                this.cargando = false;
            }
        });
    }

    navigateBack(): void {
        this.router.navigate(['/menu']);
    }
}
