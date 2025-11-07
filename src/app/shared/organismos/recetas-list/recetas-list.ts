import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Receta } from '../../../core/models/receta.model';
import { RecetaCardComponent } from '../../moleculas/receta-card/receta-card';

@Component({
  selector: 'app-recetas-list',
  standalone: true,
  imports: [CommonModule, RecetaCardComponent],
  templateUrl: './recetas-list.html',
})
export class RecetasListComponent {
  @Input() recetas: Receta[] = [];
  @Output() borrarReceta = new EventEmitter<number>();
}


