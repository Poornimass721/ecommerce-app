import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { Book } from '../../models/book';
import { BookService } from '../../services/book';

@Component({
   selector: 'app-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books {

  books: Book[] = [];
  filteredBooks: Book[] = [];
  searchText: string = '';

  constructor(
    private router: Router,
    private bookService: BookService
  ) {
    this.books = this.bookService.books;
    this.filteredBooks = this.books;
  }

  viewBook(id: number) {
    this.router.navigate(['/book-details', id]);
  }

  searchBooks() {

    this.filteredBooks = this.books.filter(book =>
      book.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      book.author.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

}