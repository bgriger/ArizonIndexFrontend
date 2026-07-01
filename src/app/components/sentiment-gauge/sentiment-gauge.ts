import { Component, computed, input } from '@angular/core';
import { NgApexchartsModule, ApexChart, ApexLegend } from 'ng-apexcharts';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-sentiment-gauge',
  imports: [NgApexchartsModule],
  templateUrl: './sentiment-gauge.html',
  styleUrl: './sentiment-gauge.scss'
})
export class SentimentGauge {
  snapshots = input<PriceSnapshot[]>([]);

  private static readonly THRESHOLD = 0.02; // moves under half a cent count as flat

  counts = computed(() => {
    const data = this.snapshots();
    let bullish = 0, bearish = 0, neutral = 0;
    for (let i = 1; i < data.length; i++) {
      const diff = data[i].price - data[i - 1].price;
      if (diff > SentimentGauge.THRESHOLD) bullish++;
      else if (diff < -SentimentGauge.THRESHOLD) bearish++;
      else neutral++;
    }
    return { bullish, neutral, bearish };
  });

  comparedCount = computed(() => Math.max(0, this.snapshots().length - 1));

  hasData = computed(() => this.snapshots().length > 1);

  series = computed<number[]>(() => {
    const c = this.counts();
    return [c.bullish, c.neutral, c.bearish];
  });

  labels = ['Bullish', 'Neutral', 'Bearish'];
  colors = ['#00c805', '#8b8d93', '#ff5000'];
chart: ApexChart = {
  type: 'donut',
  height: 240,
  background: 'transparent',
  foreColor: '#8b8d93',
  fontFamily: 'var(--font-mono)'
};
legend: ApexLegend = {
  position: 'bottom',
  labels: { colors: '#8b8d93' },
  fontFamily: 'var(--font-mono)'
};
}