import { Component, input } from '@angular/core';

@Component({
  selector: 'app-small-card',
  templateUrl: './small-card.component.html',
  styleUrl: './small-card.component.css'
})
export class SmallCardComponent {
  title = input.required<string>();
  date = input<string>('');
  image = input<string>('');
}
