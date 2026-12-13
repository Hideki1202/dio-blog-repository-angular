import { Component } from '@angular/core';
import { MenuBarComponent } from '../components/menu-bar/menu-bar.component';
import { BlogTitleComponent } from '../components/blog-title/blog-title.component';
import { BigCardComponent } from '../components/big-card/big-card.component';
import { SmallCardComponent } from '../components/small-card/small-card.component';

interface Post { title: string; date: string; image?: string; description?: string; }

@Component({
  selector: 'app-blog',
  imports: [MenuBarComponent, BlogTitleComponent, BigCardComponent, SmallCardComponent],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css'
})
export class BlogComponent {
  featured: Post = {
    title: 'Eksplorasi design untuk melamar pekerjaan UI Designer',
    date: 'Oktober 2025',
    description: 'Sebuah project kecil yang bisa membantu kamu melamar pekerjaan sebagai UI Designer.'
  };

  posts: Post[] = [
    { title: 'Mungkin yang kamu butuhkan saat ini bukan lagi latihan hapal terjun ke industri', date: 'Oktober 2025' },
    { title: 'Proses membuat layout dan komposisi pada UI Design', date: 'Oktober 2025' },
    { title: 'Apakah menggunakan Grid akan membantu kreativitas UI Designer?', date: 'Oktober 2025' }
  ];
}
