import { Component, OnInit } from '@angular/core';
import { NewsService } from 'src/app/services/news-api';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page implements OnInit {
  articles: any[] = [];
  loading = false;

  constructor(private newsService: NewsService) {}

  ngOnInit() {
    this.loadNews();
  }

  loadNews() {
    this.loading = true;
    this.newsService.getSportsHeadlines('us').subscribe({
      next: (res: any) => {
        this.articles = res.articles || [];
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }
  openArticle(url: string) {
  window.open(url, '_blank');
}

}
