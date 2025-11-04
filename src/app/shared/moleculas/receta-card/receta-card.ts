import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Receta } from '../../../core/models/receta.model';

@Component({
  selector: 'app-receta-card',
  templateUrl: './receta-card.html',
  styleUrls: ['./receta-card.scss']
})
export class RecetaCardComponent {
  @Input() receta!: Receta;
  @Output() borrar = new EventEmitter<number>();

  eliminar() {
    this.borrar.emit(this.receta.id);
  }
}

