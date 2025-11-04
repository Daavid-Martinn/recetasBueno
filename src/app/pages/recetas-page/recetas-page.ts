import { Component, OnInit } from '@angular/core';
import { Receta } from '../../core/models/receta.model';
import { RecetasService } from '../../core/services/receta.service';

@Component({
  selector: 'app-recetas-page',
  templateUrl: './recetas-page.component.html',
  styleUrls: ['./recetas-page.component.scss']
})
export class RecetasPageComponent implements OnInit {
  recetas: Receta[] = [];

  constructor(private recetasService: RecetasService) {}

  ngOnInit() {
    this.recetas = this.recetasService.obtenerRecetas();
  }

  agregarReceta(receta: Receta) {
    this.recetasService.agregarReceta(receta);
    this.recetas = this.recetasService.obtenerRecetas();
  }

  eliminarReceta(id: number) {
    this.recetasService.eliminarReceta(id);
    this.recetas = this.recetasService.obtenerRecetas();
  }
}
