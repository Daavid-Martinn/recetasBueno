import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Receta } from '../../../core/models/receta.model';
import { EstrellasComponent } from '../estrellas/estrellas'; // Ajusta la ruta si es necesario
import { RecetasService } from '../../../core/services/receta.service';

@Component({
  selector: 'app-receta-card',
  standalone: true,
  imports: [CommonModule, EstrellasComponent], // Importamos estrellas
  templateUrl: './receta-card.html',
})
export class RecetaCardComponent {
  @Input() receta!: Receta;
  @Output() accionRealizada = new EventEmitter<void>(); // Para avisar al padre que recargue

  private recetaService = inject(RecetasService);

  eliminar() {
    if(confirm('¿Borrar receta?')) {
      this.recetaService.eliminarReceta(this.receta.id).subscribe(() => {
        this.accionRealizada.emit();
      });
    }
  }

  onVotar(nota: number) {
    this.recetaService.actualizarPuntuacion(this.receta, nota).subscribe(() => {
      this.accionRealizada.emit(); // Recargamos para ver la nueva media
    });
  }
}

