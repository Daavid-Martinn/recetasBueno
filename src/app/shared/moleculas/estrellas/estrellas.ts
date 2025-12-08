import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-estrellas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './estrellas.html',
  styleUrls: ['./estrellas.scss']
})
export class EstrellasComponent implements OnChanges {
  @Input() rating: number = 0;   
  @Input() votos: number = 0;    
  @Input() readonly: boolean = false;

  @Output() nuevaVotacion = new EventEmitter<number>();

  mostrarModal = false;
  mediaSimulada: string = '0.0'; 
  miVoto: number = 0;
  ratingRedondeado: number = 0;

  ngOnChanges() {
    // Convertimos a número por si acaso viene texto
    const valorNumerico = Number(this.rating) || 0;
    this.ratingRedondeado = Math.min(Math.round(valorNumerico), 5);
  }

  votar(nota: number) {
    if (this.readonly) return;

    this.miVoto = nota;

    // --- CORRECCIÓN MATEMÁTICA ---
    // Usamos Number() para asegurar que no sumamos textos
    const ratingActual = Number(this.rating) || 0;
    const votosActuales = Number(this.votos) || 0;

    // Matemática: (Media * Votos + NuevaNota) / (Votos + 1)
    const totalPuntosPrevios = ratingActual * votosActuales;
    const totalPuntosNuevos = totalPuntosPrevios + nota;
    const nuevosVotosTotales = votosActuales + 1;
    
    const nuevaMediaCalc = totalPuntosNuevos / nuevosVotosTotales;

    // Guardamos con 1 decimal
    this.mediaSimulada = Math.min(nuevaMediaCalc, 5).toFixed(1); 

    this.mostrarModal = true;
  }

  confirmarVoto() {
    this.nuevaVotacion.emit(this.miVoto);
    this.cerrarModal();
  }

  cerrarModal() {
    this.mostrarModal = false;
  }
}