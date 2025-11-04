import { Component, EventEmitter, Output } from '@angular/core';
import { Receta } from '../../../core/models/receta.model';

@Component({
  selector: 'app-receta-form',
  templateUrl: './receta-form.html',
  styleUrls: ['./receta-form.scss']
})
export class RecetaFormComponent {
  @Output() recetaCreada = new EventEmitter<Receta>();

  titulo = '';
  imagen = '';
  ingredientesTexto = '';

  agregar() {
    if (!this.titulo || !this.imagen || !this.ingredientesTexto) return;

    const nueva: Receta = {
      id: 0,
      titulo: this.titulo,
      imagen: this.imagen,
      ingredientes: this.ingredientesTexto.split(',').map(i => i.trim())
    };

    this.recetaCreada.emit(nueva);
    this.titulo = '';
    this.imagen = '';
    this.ingredientesTexto = '';
  }
}
