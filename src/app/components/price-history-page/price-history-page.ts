import { Component } from '@angular/core';
import { PriceHistoryTable } from '../price-history-table/price-history-table';

@Component({
  selector: 'app-price-history-page',
  imports: [PriceHistoryTable],
  templateUrl: './price-history-page.html',
  styleUrl: './price-history-page.scss'
})
export class PriceHistoryPage {}