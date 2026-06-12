import { Component, computed, input } from '@angular/core';
import { NgApexchartsModule, ApexChart, ApexLegend } from 'ng-apexcharts';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-market-breadth',
  imports: [NgApexchartsModule],
  templateUrl: './market-breadth.html',
  styleUrl: './market-breadth.scss'
})
export class MarketBreadth {
  basket = input<PriceSnapshot[]>([]);
  indexHistory = input<PriceSnapshot[]>([]);

  indexPrice = computed(() => {
    const data = this.indexHistory();
    return data.length > 0 ? data[data.length - 1].price : null;
  });

  counts = computed(() => {
    const index = this.indexPrice();
    const basket = this.basket();
    let advancers = 0, decliners = 0, unchanged = 0;

    if (index === null) return { advancers, unchanged, decliners };

    for (const item of basket) {
      if (item.price > index) advancers++;
      else if (item.price < index) decliners++;
      else unchanged++;
    }

    return { advancers, unchanged, decliners };
  });

  hasData = computed(() => this.basket().length > 0 && this.indexPrice() !== null);

  series = computed<number[]>(() => {
    const c = this.counts();
    return [c.advancers, c.unchanged, c.decliners];
  });

  labels = ['Advancers', 'Unchanged', 'Decliners'];
  colors = ['#22c55e', '#9ca3af', '#ef4444'];

  chart: ApexChart = {
    type: 'donut',
    height: 240,
    background: 'transparent',
    foreColor: '#9ca3af'
  };

  legend: ApexLegend = {
    position: 'bottom',
    labels: { colors: '#9ca3af' }
  };
}
