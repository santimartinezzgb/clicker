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

    valor: number = 0;
    tiempo: number = 10;
    clicksFinales: number = 0;
    nombreUsuario: string = "";
    mostrarGuardar: boolean = false;
    guardando: boolean = false;
    partidaActiva: boolean = false;
    iconoPuerta = '/iconoPuertaCerrada.svg';

    get temporizador(): string {
        const minutos = Math.floor(this.tiempo / 60);
        const segundos = this.tiempo % 60;
        return `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
    }

    constructor(private renderer: Renderer2, private cdr: ChangeDetectorRef, private zone: NgZone, private http: HttpClient, private router: Router) { }

    navigateBack(): void {
        this.router.navigate(['/menu']);
    }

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

        if (this.nombreUsuario.trim().length > 15) {
            alert('El nombre debe tener menos de 15 caracteres');
            return;
        }

        this.guardando = true;
        this.cdr.detectChanges();
        this.http.post('http://localhost:4000/api/puntuaciones', {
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
        this.tiempo = 10;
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
