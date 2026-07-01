import { Component, OnInit, signal, computed } from '@angular/core';
import { NgApexchartsModule, ApexChart, ApexAxisChartSeries, ApexXAxis, ApexYAxis, ApexLegend, ApexMarkers, ApexStroke, ApexTooltip } from 'ng-apexcharts';
import { PriceService } from '../../services/price';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-price-scatter',
  imports: [NgApexchartsModule],
  templateUrl: './price-scatter.html',
  styleUrl: './price-scatter.scss'
})
export class PriceScatter implements OnInit {
  private rows = signal<PriceSnapshot[]>([]);
  private excluded = ['MarketIndex', 'AZN-VIX'];

  constructor(private priceService: PriceService) { }

  ngOnInit(): void {
    const from = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    this.priceService.getHistory(undefined, from).subscribe(data => this.rows.set(data));
  }

  hasData = computed(() => this.points().length >= 2);

  private points = computed<[number, number][]>(() =>
    this.rows()
      .filter(r => !this.excluded.includes(r.source))
      .map(r => [new Date(r.timestamp).getTime(), r.price])
  );

  private regressionLine = computed<[number, number][]>(() => {
    const pts = this.points();
    if (pts.length < 2) return [];
    const n = pts.length;
    const sumX = pts.reduce((a, [x]) => a + x, 0);
    const sumY = pts.reduce((a, [, y]) => a + y, 0);
    const sumXY = pts.reduce((a, [x, y]) => a + x * y, 0);
    const sumXX = pts.reduce((a, [x]) => a + x * x, 0);
    const denom = n * sumXX - sumX * sumX;
    if (denom === 0) return [];
    const slope = (n * sumXY - sumX * sumY) / denom;
    const intercept = (sumY - slope * sumX) / n;
    const xs = pts.map(([x]) => x);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    return [
      [minX, slope * minX + intercept],
      [maxX, slope * maxX + intercept]
    ];
  });

  series = computed<ApexAxisChartSeries>(() => [
  { name: 'Retailer prices', type: 'scatter', data: this.points(), zIndex: 1 },
  { name: 'Trend', type: 'line', data: this.regressionLine(), zIndex: 2 }
]);

  chart: ApexChart = {
    type: 'line',
    height: 360,
    background: 'transparent',
    foreColor: '#8b8d93',
    fontFamily: 'var(--font-mono)',
    toolbar: { show: false },
    zoom: { enabled: false }
  };
  stroke: ApexStroke = {
    width: [0, 3],
    curve: 'straight'
  };
  colors = ['#00c805', '#5b9fff'];
  markers: ApexMarkers = { size: [2, 0], fillOpacity: 0.6 };
  tooltip: ApexTooltip = {
    theme: 'dark',
    shared: false,
    intersect: true
  };
  xaxis: ApexXAxis = {
    type: 'datetime',
    labels: {
      datetimeUTC: true,
      style: { colors: '#8b8d93', fontFamily: 'var(--font-mono)', fontSize: '11px' }
    }
  };
  yaxis: ApexYAxis = {
    labels: {
      formatter: (v: number) => `$${v.toFixed(2)}`,
      style: { colors: '#8b8d93', fontFamily: 'var(--font-mono)', fontSize: '11px' }
    }
  };
  legend: ApexLegend = {
    position: 'bottom',
    labels: { colors: '#8b8d93' },
    fontFamily: 'var(--font-mono)'
  };
}