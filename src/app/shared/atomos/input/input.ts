import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input',
  templateUrl: './input.html',
  styleUrls: ['./input.scss']
})
export class InputComponent {
  @Input() placeholder = '';
  @Input() type = 'text';
  @Input() model: string = '';
}
