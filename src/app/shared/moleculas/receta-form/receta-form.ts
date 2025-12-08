import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Receta } from '../../../core/models/receta.model';

@Component({
  selector: 'app-receta-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './receta-form.html',
})
export class RecetaFormComponent {
  titulo = '';
  imagen = '';
  ingredientesTexto = '';

  @Output() recetaCreada = new EventEmitter<Receta>();

  agregar() {
    if (!this.titulo || !this.ingredientesTexto) return;

    // AQUI ESTABA EL ERROR:
    // Debemos añadir puntuacion y votos inicializados a 0
    const receta: Receta = {
      id: 0, // El ID real lo pondrá MockAPI, pero el modelo pide número
      titulo: this.titulo,
      imagen: this.imagen || 'https://cdn.pixabay.com/photo/2014/12/21/23/28/recipe-575434_1280.png',
      ingredientes: this.ingredientesTexto.split(',').map(i => i.trim()),
      puntuacion: 0, // <--- NUEVO: Inicializamos a 0
      votos: 0       // <--- NUEVO: Inicializamos a 0
    };

    this.recetaCreada.emit(receta);

    // Limpiar el formulario
    this.titulo = '';
    this.imagen = '';
    this.ingredientesTexto = '';
  }
}


