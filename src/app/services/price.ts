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

  getHistory(): Observable<PriceSnapshot[]> {
    return this.http.get<PriceSnapshot[]>(`${this.apiUrl}/history`);
  }

  capture(): Observable<PriceSnapshot> {
    return this.http.post<PriceSnapshot>(`${this.apiUrl}/capture`, {});
  }
}