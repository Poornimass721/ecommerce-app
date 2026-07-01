import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

import { Book } from '../../models/book';
import { BookService } from '../../services/book';
import { CartService } from '../../services/cart';

@Component({
  selector: 'app-book-details',
  imports: [CommonModule],
  templateUrl: './book-details.html',
  styleUrl: './book-details.css'
})
export class BookDetails implements OnInit {

  book?: Book;

  constructor(
    private route: ActivatedRoute,
    private bookService: BookService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.book = this.bookService.getBookById(id);

  }

  addToCart(): void {

    if (this.book) {
      this.cartService.addToCart(this.book);
      alert('Book added to cart successfully!');
    }

  }

}