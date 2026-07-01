import { Component, computed, input } from '@angular/core';
import { NgApexchartsModule, ApexChart, ApexLegend, ApexPlotOptions, ApexXAxis, ApexDataLabels } from 'ng-apexcharts';

export interface BreadthData {
  advancers: number;
  unchanged: number;
  decliners: number;
  comparedCount: number;
}

@Component({
  selector: 'app-market-breadth',
  imports: [NgApexchartsModule],
  templateUrl: './market-breadth.html',
  styleUrl: './market-breadth.scss'
})
export class MarketBreadth {
  breadth = input<BreadthData | null>(null);

  hasData = computed(() => {
    const b = this.breadth();
    return b !== null && b.comparedCount >= 1;
  });

  comparedCount = computed(() => this.breadth()?.comparedCount ?? 0);

  series = computed(() => {
    const b = this.breadth();
    return [
      { name: 'Advancers', data: [b?.advancers ?? 0] },
      { name: 'Unchanged', data: [b?.unchanged ?? 0] },
      { name: 'Decliners', data: [b?.decliners ?? 0] }
    ];
  });

  colors = ['#00c805', '#8b8d93', '#ff5000'];
  chart: ApexChart = {
    type: 'bar',
    height: 120,
    stacked: true,
    stackType: '100%',
    background: 'transparent',
    foreColor: '#8b8d93',
    fontFamily: 'var(--font-mono)',
    toolbar: { show: false }
  };
  plotOptions: ApexPlotOptions = {
    bar: {
      horizontal: true,
      barHeight: '45%'
    }
  };
  dataLabels: ApexDataLabels = {
    enabled: true,
    style: { fontFamily: 'var(--font-mono)', fontSize: '11px' },
    formatter: (val: number) => val > 0 ? `${Math.round(val)}%` : ''
  };
  xaxis: ApexXAxis = {
    categories: ['Breadth'],
    labels: { show: false },
    axisBorder: { show: false },
    axisTicks: { show: false }
  };
  legend: ApexLegend = {
    position: 'bottom',
    labels: { colors: '#8b8d93' },
    fontFamily: 'var(--font-mono)'
  };
}
