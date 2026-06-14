import { Component, computed, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceSnapshot } from '../../models/price-snapshot';

const BASELINE = 0.99;
const RANGE = 0.15; // +/- 30 cents maps to the full 0-100% bar

@Component({
  selector: 'app-recession-gauge',
  imports: [CommonModule],
  templateUrl: './recession-gauge.html',
  styleUrl: './recession-gauge.scss'
})
export class RecessionGauge {
  snapshots = input<PriceSnapshot[]>([]);

  latest = computed(() => {
    const data = this.snapshots();
    return data.length > 0 ? data[data.length - 1].price : BASELINE;
  });

  needlePosition = computed(() => {
    const price = this.latest();
    const pct = ((price - (BASELINE - RANGE)) / (RANGE * 2)) * 100;
    return Math.min(100, Math.max(0, pct));
  });

  status = computed(() => {
    const diff = this.latest() - BASELINE;
    if (diff > 0.05) return 'High Inflation';
    if (diff > 0) return 'Inflation';
    if (diff < -0.05) return 'clear';
    return 'stable';
  });

  statusClass = computed(() => {
    const diff = this.latest() - BASELINE;
    if (diff > 0.05) return 'High Deflation';
    if (diff > 0) return 'Deflation';
    if (diff < -0.05) return 'clear';
    return 'stable';
  });
}
