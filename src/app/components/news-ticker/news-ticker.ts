import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NewsService } from '../../services/news';

@Component({
  selector: 'app-news-ticker',
  imports: [CommonModule],
  templateUrl: './news-ticker.html',
  styleUrl: './news-ticker.scss'
})
export class NewsTicker implements OnInit {
  headlines = signal<string[]>([]);

  constructor(private newsService: NewsService) {}

  ngOnInit(): void {
    this.newsService.getHeadlines().subscribe(data => this.headlines.set(data));
  }
}
