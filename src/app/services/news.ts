import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NewsService {
  private readonly apiUrl = '/api/news';

  constructor(private http: HttpClient) {}

  getHeadlines(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/headlines`);
  }
}
