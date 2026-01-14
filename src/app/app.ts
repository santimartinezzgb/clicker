import { Component, ElementRef, ViewChild, AfterViewInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {

  @ViewChild('titulo') titulo!: ElementRef;
  valor: number = 0;
  temporizador: number = 10;
  interval: any;
  clicksFinales: number = 0;

  constructor(private renderer: Renderer2) { }

  ngAfterViewInit(): void {
    this.renderer.setStyle(this.titulo.nativeElement, 'color', 'blue');
  }

  incrementarContador(): void {
    this.valor += 1;
    document.getElementById("pulsaciones")!.textContent = this.valor.toString();
  }

  finalizarPartida(): void {
    this.clicksFinales = this.valor;
    clearInterval(this.interval);

    //Guardar en db sqlite
    const partida = {
      pulsaciones: this.valor
    };
    console.log("Partida guardada:", partida);
    alert(`¡Partida finalizada! Pulsaciones totales: ${this.valor}`);
  }

  iniciarTiempo() {
    const i = setInterval(() => {

      this.temporizador--;

      // Actualizar el temporizador en la interfaz
      document.getElementById("temporizador")!.textContent = this.temporizador.toString();

      // Finalizar partida cuando el temporizador llega a 0
      if (this.temporizador <= 0) {
        clearInterval(i);
        this.finalizarPartida();
      }
    }, 1000);
    this.interval = i;
  }

  iniciarPartida() {
    this.reiniciarMarcadores();
    this.iniciarTiempo();
    document.getElementById("pulsaciones")!.textContent = this.valor.toString();
  }

  reiniciarMarcadores() {
    this.valor = 0;
    this.temporizador = 10;
    document.getElementById("pulsaciones")!.textContent = this.valor.toString();
    document.getElementById("temporizador")!.textContent = this.temporizador.toString();
  }
}
