import { Component } from '@angular/core';
import { RecetasPageComponent } from './pages/recetas-page/recetas-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RecetasPageComponent],
  templateUrl: './app.html',
})
export class AppComponent {}

