export interface MenuItem {
  id: string;
  name: string;
  price: number; // in Rupiah
  imageUrl: string;
  alt?: string;
  badge?: string;
}

export interface CartLine {
  item: MenuItem;
  quantity: number;
}
