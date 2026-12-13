import { Component, input } from '@angular/core';

@Component({
  selector: 'app-menu-bar',
  templateUrl: './menu-bar.component.html',
  styleUrl: './menu-bar.component.css'
})
export class MenuBarComponent {
  links = input<string[]>(['Home', 'Blog', 'Portfolio', 'Sobre', 'Contato']);
}
