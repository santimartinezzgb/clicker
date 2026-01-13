import { Component, ElementRef, ViewChild, AfterViewInit, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {

  @ViewChild('titulo') titulo!: ElementRef;
  contador = document.getElementById("pulsaciones")?.textContent;
  valorReinicio: number = 0;
  valor = 0;
  temporizador: number = 30;
  interval: any;

  constructor(private renderer: Renderer2) { }

  ngAfterViewInit(): void {
    // ejemplo: cambiar color inicial
    this.renderer.setStyle(this.titulo.nativeElement, 'color', 'blue');
  }

  incrementar(): void {
    this.valor += 1;
    document.getElementById("pulsaciones")!.textContent = this.valor.toString();
  }

  guardar(): void {
    document.getElementById("pulsaciones")!.textContent = this.valorReinicio.toString();
    this.valor = this.valorReinicio;
  }

  startTimer() {
    this.interval = setInterval(() => {
      if (this.temporizador > 0) {
        this.temporizador--;
      }
    }, 1000)
  }

  pauseTimer() {
    this.temporizador = 30;
  }
}
