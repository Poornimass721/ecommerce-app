import { CartItem } from './cart';

export interface Order {
  id: number;
  items: CartItem[];
  totalAmount: number;
  orderDate: Date;
}