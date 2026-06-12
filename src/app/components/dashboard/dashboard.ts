import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceService } from '../../services/price';
import { PriceSnapshot } from '../../models/price-snapshot';
import { PriceChart } from '../price-chart/price-chart';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, PriceChart],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  snapshots = signal<PriceSnapshot[]>([]);

  constructor(private priceService: PriceService) { }

  ngOnInit(): void {
    this.loadHistory();
  }

  loadHistory(): void {
    this.priceService.getHistory().subscribe(data => {
      this.snapshots.set(data);
    });
  }

  capturePrice(): void {
    this.priceService.capture().subscribe(() => {
      this.loadHistory();
    });
  }
}
