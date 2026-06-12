import { Component, computed, input } from '@angular/core';
import { NgApexchartsModule, ApexAxisChartSeries, ApexChart, ApexXAxis, ApexYAxis, ApexStroke, ApexGrid, ApexTooltip } from 'ng-apexcharts';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-price-chart',
  imports: [NgApexchartsModule],
  templateUrl: './price-chart.html',
  styleUrl: './price-chart.scss'
})
export class PriceChart {
  snapshots = input<PriceSnapshot[]>([]);

  series = computed<ApexAxisChartSeries>(() => [{
    name: 'AriZona Iced Tea (Fake)',
    data: this.snapshots().map(s => ({
      x: new Date(s.timestamp).getTime(),
      y: s.price
    }))
  }]);

  chart: ApexChart = {
    type: 'line',
    height: 400,
    background: 'transparent',
    foreColor: '#00ff00',
    toolbar: { show: false },
    animations: { enabled: true }
  };

  xaxis: ApexXAxis = {
    type: 'datetime',
    labels: { style: { colors: '#00ff00' } }
  };

  yaxis: ApexYAxis = {
    labels: {
      formatter: (val: number) => `$${val.toFixed(3)}`,
      style: { colors: '#00ff00' }
    }
  };

  stroke: ApexStroke = {
    curve: 'straight',
    width: 2,
    colors: ['#00ff00']
  };

  grid: ApexGrid = {
    borderColor: '#333'
  };

  tooltip: ApexTooltip = {
    theme: 'dark',
    x: { format: 'MMM dd HH:mm:ss' }
  };
}
