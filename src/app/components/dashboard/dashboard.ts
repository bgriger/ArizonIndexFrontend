import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceService } from '../../services/price';
import { PriceSnapshot } from '../../models/price-snapshot';
import { PriceTicker } from '../price-ticker/price-ticker';
import { PriceChart } from '../price-chart/price-chart';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, PriceTicker, PriceChart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  krogerHistory = signal<PriceSnapshot[]>([]);
  marketIndexHistory = signal<PriceSnapshot[]>([]);
  allSnapshots = signal<PriceSnapshot[]>([]);

  latestOtherSources = computed(() => {
    const latestBySource = new Map<string, PriceSnapshot>();
    for (const snap of this.allSnapshots()) {
      if (snap.source === 'Kroger' || snap.source === 'MarketIndex') continue;
      const existing = latestBySource.get(snap.source);
      if (!existing || new Date(snap.timestamp) > new Date(existing.timestamp)) {
        latestBySource.set(snap.source, snap);
      }
    }
    return Array.from(latestBySource.values());
  });

  constructor(private priceService: PriceService) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.priceService.getHistory('Kroger').subscribe(data => this.krogerHistory.set(data));
    this.priceService.getHistory('MarketIndex').subscribe(data => this.marketIndexHistory.set(data));
    this.priceService.getHistory().subscribe(data => this.allSnapshots.set(data));
  }

  capturePrice(): void {
    this.priceService.capture().subscribe(() => this.loadData());
  }
}
