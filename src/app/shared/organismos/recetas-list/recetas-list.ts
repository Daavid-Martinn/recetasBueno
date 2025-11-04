import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Receta } from '../../../core/models/receta.model';

@Component({
  selector: 'app-recetas-list',
  templateUrl: './recetas-list.html',
  styleUrls: ['./recetas-list.scss']
})
export class RecetasListComponent {
  @Input() recetas: Receta[] = [];
  @Output() borrarReceta = new EventEmitter<number>();
}
