export interface PriceSnapshot {
  id: number;
  source: string;
  price: number;
  timestamp: string;
}

export interface PagedResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}