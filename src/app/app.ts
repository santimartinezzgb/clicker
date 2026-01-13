import { Component, ElementRef, ViewChild, AfterViewInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {

  @ViewChild('titulo') titulo!: ElementRef;
  valor: number = 0;
  temporizador: number = 30;
  interval: any;

  constructor(private renderer: Renderer2) { }

  ngAfterViewInit(): void {
    this.renderer.setStyle(this.titulo.nativeElement, 'color', 'blue');
  }

  incrementarContador(): void {
    this.valor += 1;
    document.getElementById("pulsaciones")!.textContent = this.valor.toString();
  }

  guardarPartida(): void { }

  iniciarTiempo() {
    this.interval = setInterval(() => {
      if (this.temporizador > 0) {
        this.temporizador--;
        document.getElementById("temporizador")!.textContent = this.temporizador.toString();
      }
    }, 1000)
  }

  reiniciarPartida() {
    this.temporizador = 30;
    this.valor = 0;
    document.getElementById("pulsaciones")!.textContent = this.valor.toString();
  }
}
