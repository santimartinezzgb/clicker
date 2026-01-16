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

    palabraBoton: string = "Iniciar";
    valor: number = 0;
    tiempo: number = 10;
    clicksFinales: number = 0;
    nombreUsuario: string = "";
    mostrarGuardar: boolean = false;
    guardando: boolean = false;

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
        // Componente inicializado
    }

    activarPartida(): void {
        if (this.palabraBoton === "Iniciar") {
            this.iniciarPartida();
        } else {
            this.reiniciarMarcadores();
            this.mostrarGuardar = false;
        }
    }

    incrementarContador(): void {
        if (this.tiempo > 0 && this.palabraBoton === "Reiniciar") {
            this.valor += 1;
        }
    }

    finalizarPartida(): void {
        this.clicksFinales = this.valor;
        this.mostrarGuardar = true;
        this.palabraBoton = "Iniciar";
        this.renderer.removeAttribute(this.boton_click.nativeElement, 'disabled');
    }

    guardarPartida(): void {
        if (!this.nombreUsuario.trim()) {
            return;
        }

        this.guardando = true;
        this.http.post('http://localhost:4000/api/puntuaciones', {
            nombre: this.nombreUsuario,
            puntos: this.valor
        }).subscribe({
            next: (res) => {
                this.guardando = false;
                this.mostrarGuardar = false;
                this.nombreUsuario = "";
                this.reiniciarMarcadores();
            },
            error: (err) => {
                console.error(err);
                this.guardando = false;
            }
        });
    }

    cancelarGuardar(): void {
        this.mostrarGuardar = false;
        this.nombreUsuario = "";
        this.reiniciarMarcadores();
    }

    iniciarTiempo(): void {
        this.zone.run(() => {
            const intervalo = setInterval(() => {
                this.tiempo--;
                this.cdr.detectChanges();

                if (this.tiempo === 0) {
                    clearInterval(intervalo);
                    this.finalizarPartida();
                }
            }, 1000);
        });
    }

    iniciarPartida(): void {
        this.palabraBoton = "Reiniciar";
        this.reiniciarMarcadores();
        this.iniciarTiempo();
    }

    reiniciarMarcadores(): void {
        this.valor = 0;
        this.tiempo = 10;
    }
}
