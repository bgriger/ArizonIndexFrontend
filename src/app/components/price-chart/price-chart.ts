import { Component, computed, input } from '@angular/core';
import { NgApexchartsModule, ApexDataLabels, ApexAxisChartSeries, ApexChart, ApexXAxis, ApexYAxis, ApexStroke, ApexGrid, ApexTooltip, ApexFill } from 'ng-apexcharts';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-price-chart',
  imports: [NgApexchartsModule],
  templateUrl: './price-chart.html',
  styleUrl: './price-chart.scss'
})
export class PriceChart {
  snapshots = input<PriceSnapshot[]>([]);
  seriesName = input<string>('Price');
  series = computed<ApexAxisChartSeries>(() => [{
    name: this.seriesName(),
    data: this.snapshots().map(s => ({
      x: new Date(s.timestamp).getTime(),
      y: s.price
    }))
  }]);

  yaxis = computed<ApexYAxis>(() => {
    const prices = this.snapshots().map(s => s.price);
    const min = prices.length ? Math.min(...prices) : 0;
    const max = prices.length ? Math.max(...prices) : 1;
    const padding = Math.max((max - min) * 0.1, 0.05);
    return {
      min: Math.max(0, min - padding),
      max: max + padding,
      labels: {
        formatter: (val: number) => `$${val.toFixed(3)}`,
        style: { colors: '#8b8d93', fontFamily: 'var(--font-mono)', fontSize: '11px' }
      }
    };
  });
  chart: ApexChart = {
    type: 'area',
    height: 300,
    background: 'transparent',
    foreColor: '#8b8d93',
    fontFamily: 'var(--font-mono)',
    toolbar: { show: false },
    zoom: { enabled: false },
    animations: { enabled: true }
  };
  stroke: ApexStroke = {
    curve: 'straight',
    width: 1.5,
    colors: ['#00c805']
  };
  dataLabels: ApexDataLabels = {
    enabled: false
  };
  fill: ApexFill = {
    type: 'gradient',
    gradient: {
      shadeIntensity: 1,
      opacityFrom: 0.25,
      opacityTo: 0,
      stops: [0, 100]
    },
    colors: ['#00c805']
  };
  xaxis: ApexXAxis = {
    type: 'datetime',
    labels: {
      style: { colors: '#8b8d93', fontFamily: 'var(--font-mono)', fontSize: '11px' },
      datetimeFormatter: { hour: 'h:mm TT' }
    }
  };
  grid: ApexGrid = {
    borderColor: '#26272b',
    strokeDashArray: 3,
    xaxis: { lines: { show: false } }
  };
  tooltip: ApexTooltip = {
    theme: 'dark',
    x: { format: 'MMM dd HH:mm:ss' }
  };
}