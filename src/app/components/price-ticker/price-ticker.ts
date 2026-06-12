
import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-price-ticker',
  imports: [CommonModule],
  templateUrl: './price-ticker.html',
  styleUrl: './price-ticker.scss'
})
export class PriceTicker {
  snapshots = input<PriceSnapshot[]>([]);
  symbol = input<string>('AZNT');

  latest = computed(() => {
    const data = this.snapshots();
    return data.length > 0 ? data[data.length - 1] : null;
  });

  previous = computed(() => {
    const data = this.snapshots();
    return data.length > 1 ? data[data.length - 2] : null;
  });

  change = computed(() => {
    const latest = this.latest();
    const previous = this.previous();
    if (!latest || !previous) return 0;
    return latest.price - previous.price;
  });

  percentChange = computed(() => {
    const previous = this.previous();
    const change = this.change();
    if (!previous || previous.price === 0) return 0;
    return (change / previous.price) * 100;
  });

  isUp = computed(() => this.change() > 0);
  isDown = computed(() => this.change() < 0);
}