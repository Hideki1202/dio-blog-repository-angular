import { Component, input } from '@angular/core';

@Component({
  selector: 'app-blog-title',
  templateUrl: './blog-title.component.html',
  styleUrl: './blog-title.component.css'
})
export class BlogTitleComponent {
  title = input<string>('THE BLOG');
}
