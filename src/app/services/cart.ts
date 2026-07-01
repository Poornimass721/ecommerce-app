import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems: CartItem[] = [];

  addToCart(book: Book): void {

    const existingBook = this.cartItems.find(
      item => item.book.id === book.id
    );

    if (existingBook) {
      existingBook.quantity++;
    } else {
      this.cartItems.push({
        book: book,
        quantity: 1
      });
    }
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  getCartCount(): number {
    return this.cartItems.reduce((total, item) => total + item.quantity, 0);
  }

}