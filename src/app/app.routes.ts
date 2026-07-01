import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { About } from './components/about/about';
import { PriceHistoryPage } from './components/price-history-page/price-history-page';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'about', component: About },
  { path: 'history', component: PriceHistoryPage },
];
