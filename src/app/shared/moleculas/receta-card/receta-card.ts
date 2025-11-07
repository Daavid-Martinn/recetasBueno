import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Receta } from '../../../core/models/receta.model';

@Component({
  selector: 'app-receta-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './receta-card.html',
})
export class RecetaCardComponent {
  @Input() receta!: Receta;
  @Output() borrar = new EventEmitter<number>();

  eliminar() {
    this.borrar.emit(this.receta.id);
  }
}

