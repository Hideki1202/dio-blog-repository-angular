import { Component } from '@angular/core';
import { BlogComponent } from './blog/blog.component';

@Component({
  selector: 'app-root',
  imports: [BlogComponent],
  template: '<app-blog />',
  styles: []
})
export class AppComponent {}
