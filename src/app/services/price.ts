import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PriceSnapshot } from '../models/price-snapshot';

@Injectable({
  providedIn: 'root'
})
export class PriceService {
  private readonly apiUrl = 'http://localhost:5242/api/prices';

  constructor(private http: HttpClient) { }

  getHistory(source?: string): Observable<PriceSnapshot[]> {
  let url = `${this.apiUrl}/history`;
  if (source) {
    url += `?source=${encodeURIComponent(source)}`;
  }
  return this.http.get<PriceSnapshot[]>(url);
  }

getSources(): Observable<string[]> {
  return this.http.get<string[]>(`${this.apiUrl}/sources`);
  }

  capture(): Observable<PriceSnapshot> {
    return this.http.post<PriceSnapshot>(`${this.apiUrl}/capture`, {});
  }
}