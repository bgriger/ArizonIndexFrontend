import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceService } from '../../services/price';
import { PriceSnapshot } from '../../models/price-snapshot';
import { BreadthData } from '../market-breadth/market-breadth';
import { PriceTicker } from '../price-ticker/price-ticker';
import { PriceChart } from '../price-chart/price-chart';
import { SentimentGauge } from '../sentiment-gauge/sentiment-gauge';
import { MarketBreadth } from '../market-breadth/market-breadth';
import { NewsTicker } from '../news-ticker/news-ticker';
import { RecessionGauge } from '../recession-gauge/recession-gauge';
import { PriceHistoryTable } from '../price-history-table/price-history-table';
import { PriceScatter } from '../price-scatter/price-scatter';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, PriceTicker, PriceChart, SentimentGauge, MarketBreadth, NewsTicker, RecessionGauge, PriceHistoryTable, PriceScatter],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  krogerHistory = signal<PriceSnapshot[]>([]);
  marketIndexHistory = signal<PriceSnapshot[]>([]);
  vixHistory = signal<PriceSnapshot[]>([]);
  breadth = signal<BreadthData | null>(null);

  constructor(private priceService: PriceService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.priceService.getHistory('Kroger').subscribe(data => this.krogerHistory.set(data));
    this.priceService.getHistory('MarketIndex').subscribe(data => this.marketIndexHistory.set(data));
    this.priceService.getHistory('AZN-VIX').subscribe(data => this.vixHistory.set(data));
    this.priceService.getBreadth().subscribe(data => this.breadth.set(data));
  }

  capturePrice(): void {
    this.priceService.capture().subscribe(() => this.loadData());
  }
}