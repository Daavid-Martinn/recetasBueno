import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './input.html',
  styleUrls: ['./input.scss']
})
export class InputComponent {
  @Input() model: any;
  @Input() type = 'text';
  @Input() placeholder = '';
}
