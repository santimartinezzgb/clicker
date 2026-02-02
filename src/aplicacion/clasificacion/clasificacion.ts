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

    // Constantes
    readonly RUTA_MENU = '/menu';
    readonly ICONO_PUERTA_CERRADA = '/iconoPuertaCerrada.svg';
    readonly ICONO_PUERTA_ABIERTA = '/iconoPuertaAbierta.svg';
    readonly API_URL_PUNTUACIONES = 'http://localhost:4000/api/puntuaciones';
    readonly API_URL_SIMPSONS = 'https://thesimpsonsapi.com/api';

    // Variables
    puntuaciones: Puntuacion[] = [];
    cargando: boolean = true;
    iconoPuerta = this.ICONO_PUERTA_CERRADA;
    seleccionEliminarId: number | null = null;

    // Constructor
    constructor(private router: Router, private http: HttpClient, private cdr: ChangeDetectorRef) { }

    // Métodos
    ngOnInit(): void {
        this.obtenerPuntuaciones();
    }

    obtenerPuntuaciones(): void {
        this.cargando = true;

        this.http.get<Puntuacion[]>(this.API_URL_PUNTUACIONES).subscribe({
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

    solicitarEliminar(id: number): void {
        this.seleccionEliminarId = id;
        this.cdr.detectChanges();
    }

    cancelarEliminar(): void {
        this.seleccionEliminarId = null;
        this.cdr.detectChanges();
    }

    confirmarEliminar(id: number): void {
        this.eliminarPuntuacion(id);
        this.seleccionEliminarId = null;
    }

    eliminarPuntuacion(id: number): void {
        const url = `${this.API_URL_PUNTUACIONES}/${id}`;
        this.http.delete(url).subscribe({
            next: () => {
                this.puntuaciones = this.puntuaciones.filter(p => p.id !== id);
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Error al eliminar puntuación', err);
            }
        });
    }

    async cargarFotosSimpson(): Promise<void> {

        for (let i = 0; i < this.puntuaciones.length; i++) {
            try {
                const idJugador = this.puntuaciones[i].id;
                this.puntuaciones[i].foto = await this.obtenerFotoSimpson(idJugador);
            } catch (err) {
                console.error('Error al obtener foto de Simpson', err);
                this.puntuaciones[i].foto = '';
            }
            this.cdr.detectChanges();
        }
    }

    obtenerFotoSimpson = (idJugador: number) => fetch(`${this.API_URL_SIMPSONS}/characters/${idJugador}`)
        .then(response => response.json())
        .then(character => {
            return `https://cdn.thesimpsonsapi.com/500${character.portrait_path}`;
        });


    onMouseEnterSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_ABIERTA;
        this.cdr.detectChanges();
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_CERRADA;
        this.cdr.detectChanges();
    }

    salir() {
        this.router.navigate([this.RUTA_MENU]);
    }
}
