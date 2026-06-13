import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PriceService } from '../../services/price';
import { PriceSnapshot } from '../../models/price-snapshot';

@Component({
  selector: 'app-price-history-table',
  imports: [CommonModule],
  templateUrl: './price-history-table.html',
  styleUrl: './price-history-table.scss'
})
export class PriceHistoryTable implements OnInit {
  items = signal<PriceSnapshot[]>([]);
  page = signal(1);
  totalCount = signal(0);
  pageSize = 20;

  totalPages = computed(() => Math.max(1, Math.ceil(this.totalCount() / this.pageSize)));

  constructor(private priceService: PriceService) {}

  ngOnInit(): void {
    this.loadPage();
  }

  loadPage(): void {
    this.priceService.getHistoryPaged(undefined, this.page(), this.pageSize).subscribe(result => {
      this.items.set(result.items);
      this.totalCount.set(result.totalCount);
    });
  }

  nextPage(): void {
    if (this.page() < this.totalPages()) {
      this.page.set(this.page() + 1);
      this.loadPage();
    }
  }

  prevPage(): void {
    if (this.page() > 1) {
      this.page.set(this.page() - 1);
      this.loadPage();
    }
  }
}