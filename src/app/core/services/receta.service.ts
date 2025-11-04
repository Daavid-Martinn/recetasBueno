import { Injectable } from '@angular/core';
import { Receta } from '../models/receta.model';

@Injectable({ providedIn: 'root' })
export class RecetasService {
  private recetas: Receta[] = [
    {
      id: 1,
      titulo: 'Tacos',
      imagen: 'assets/imagenes/tacos.jpg',
      ingredientes: ['Tortillas', 'Carne de cerdo', 'Piña', 'Cebolla', 'Cilantro']
    },
    {
      id: 2,
      titulo: 'Paella',
      imagen: 'assets/imagenes/paella.jpg',
      ingredientes: ['Arroz', 'Pollo', 'Mariscos', 'Pimiento', 'Azafrán']
    }
  ];

  obtenerRecetas(): Receta[] {
    return this.recetas;
  }

  agregarReceta(receta: Receta): void {
    receta.id = Date.now();
    this.recetas.push(receta);
  }

  eliminarReceta(id: number): void {
    this.recetas = this.recetas.filter(r => r.id !== id);
  }
}
