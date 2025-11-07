import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Receta } from '../../core/models/receta.model';
import { RecetaFormComponent } from '../../shared/moleculas/receta-form/receta-form';
import { RecetasListComponent } from '../../shared/organismos/recetas-list/recetas-list';

@Component({
  selector: 'app-recetas-page',
  standalone: true,
  imports: [CommonModule, RecetaFormComponent, RecetasListComponent],
  templateUrl: './recetas-page.html',
})
export class RecetasPageComponent {
  recetas: Receta[] = [];

  constructor() {
    // ✅ Recetas que se muestran por defecto al iniciar
    this.recetas = [
      {
        id: 1,
        titulo: 'Tacos al Pastor',
        ingredientes: ['Tortillas', 'Carne de cerdo', 'Piña', 'Cebolla', 'Cilantro'],
        imagen: 'https://www.pequerecetas.com/wp-content/uploads/2020/10/tacos-mexicanos.jpg',
      },
      {
        id: 2,
        titulo: 'Paella Valenciana',
        ingredientes: ['Arroz', 'Pollo', 'Mariscos', 'Pimiento', 'Azafrán'],
        imagen: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/01_Paella_Valenciana_original.jpg/1200px-01_Paella_Valenciana_original.jpg',
      },
      {
        id: 3,
        titulo: 'Pizza Margarita',
        ingredientes: ['Masa', 'Tomate', 'Mozzarella', 'Albahaca'],
        imagen: 'https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_1280.jpg',
      },
    ];
  }

  agregarReceta(receta: Receta) {
    const nueva = { ...receta, id: Date.now() };
    this.recetas.push(nueva);
  }

  eliminarReceta(id: number) {
    this.recetas = this.recetas.filter(r => r.id !== id);
  }
}
