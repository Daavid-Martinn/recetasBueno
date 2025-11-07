import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-image',
  standalone: true,
  templateUrl: './image.html',
  styleUrls: ['./image.scss']
})
export class ImageComponent {
  @Input() src = '';
  @Input() alt = '';
}
