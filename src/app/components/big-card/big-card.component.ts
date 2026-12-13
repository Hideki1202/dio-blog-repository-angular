import { Component, input } from '@angular/core';

@Component({
  selector: 'app-big-card',
  templateUrl: './big-card.component.html',
  styleUrl: './big-card.component.css'
})
export class BigCardComponent {
  title = input.required<string>();
  description = input<string>('');
  date = input<string>('');
  image = input<string>('');
}
