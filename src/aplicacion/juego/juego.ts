import { Component, ElementRef, ViewChild, AfterViewInit, Renderer2, ChangeDetectorRef, NgZone } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-juego',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    templateUrl: './juego.html',
    styleUrl: './juego.css'
})
export class JuegoComponent implements AfterViewInit {

    @ViewChild('boton_click') boton_click!: ElementRef;
    @ViewChild('tiempo') tiempoRef!: ElementRef;
    @ViewChild('boton_volver') boton_volver!: ElementRef;

    // Constantes
    readonly NOMBRE_MAX_CARACTERES = 15;
    readonly TIEMPO_INICIAL = 10;
    readonly RUTA_MENU = '/menu';
    readonly URL_API_PUNTUACIONES = 'http://localhost:4000/api/puntuaciones';
    readonly ICONO_PUERTA_CERRADA = '/iconoPuertaCerrada.svg';
    readonly ICONO_PUERTA_ABIERTA = '/iconoPuertaAbierta.svg';

    // Variables
    valor: number = 0;
    tiempo: number = this.TIEMPO_INICIAL;
    clicksFinales: number = 0;
    nombreUsuario: string = "";
    mostrarGuardar: boolean = false;
    guardando: boolean = false;
    partidaActiva: boolean = false;
    iconoPuerta: string = this.ICONO_PUERTA_CERRADA;

    // Getters
    get temporizador(): string {
        const minutos = Math.floor(this.tiempo / 60);
        const segundos = this.tiempo % 60;
        return `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    }

    // Constructor
    constructor(private renderer: Renderer2, private cdr: ChangeDetectorRef, private zone: NgZone, private http: HttpClient, private router: Router) { }

    // Métodos
    ngAfterViewInit(): void {
    }

    incrementarContador(): void {
        if (!this.partidaActiva) {
            this.iniciarPartida();
            this.partidaActiva = true;
        }
        if (this.tiempo > 0 && this.partidaActiva) {
            this.valor += 1;
        }
    }

    finalizarPartida(): void {
        this.clicksFinales = this.valor;
        this.mostrarGuardar = true;
        this.partidaActiva = false;
        this.renderer.removeAttribute(this.boton_click.nativeElement, 'disabled');
        this.cdr.detectChanges();
    }

    guardarPartida(): void {

        if (!this.nombreUsuario.trim()) {
            return;
        }

        if (this.nombreUsuario.trim().length > this.NOMBRE_MAX_CARACTERES) {
            alert(`El nombre debe tener menos de ${this.NOMBRE_MAX_CARACTERES} caracteres`);
            return;
        }

        this.guardando = true;
        this.cdr.detectChanges();
        this.http.post(this.URL_API_PUNTUACIONES, {
            nombre: this.nombreUsuario,
            puntos: this.valor
        }).subscribe({
            next: (res) => {
                this.guardando = false;
                this.mostrarGuardar = false;
                this.nombreUsuario = "";
                this.partidaActiva = false;
                this.reiniciarMarcadores();
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error(err);
                this.guardando = false;
                this.cdr.detectChanges();
            }
        });
    }

    cancelarGuardar(): void {
        this.mostrarGuardar = false;
        this.nombreUsuario = "";
        this.partidaActiva = false;
        this.reiniciarMarcadores();
        this.cdr.detectChanges();
    }

    iniciarTiempo(): void {
        this.zone.run(() => {
            const intervalo = setInterval(() => {
                this.tiempo--;
                this.cdr.detectChanges();// Actualiza la vista


                if (this.tiempo === 0) {
                    clearInterval(intervalo);
                    this.finalizarPartida();
                }
            }, 1000);
        });
    }

    iniciarPartida(): void {
        this.reiniciarMarcadores();
        this.iniciarTiempo();
    }

    reiniciarMarcadores(): void {
        this.valor = 0;
        this.tiempo = this.TIEMPO_INICIAL;
    }
    onMouseEnterSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_ABIERTA;
        this.cdr.detectChanges();
    }

    onMouseLeaveSalir() {
        this.iconoPuerta = this.ICONO_PUERTA_CERRADA;
        this.cdr.detectChanges();
    }

    salir(): void {
        this.router.navigate([this.RUTA_MENU]);
    }
}
