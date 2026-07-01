import { Injectable } from '@angular/core';
import { Book } from '../models/book';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  books: Book[] = [

    {
      id: 1,
      title: 'Java Programming',
      author: 'James Gosling',
      category: 'Programming',
      price: 499,
      rating: 4.8,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=Java'
    },

    {
      id: 2,
      title: 'Python Basics',
      author: 'Guido van Rossum',
      category: 'Programming',
      price: 399,
      rating: 4.7,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=Python'
    },

    {
      id: 3,
      title: 'Angular for Beginners',
      author: 'Google',
      category: 'Web Development',
      price: 599,
      rating: 4.6,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=Angular'
    },

    {
      id: 4,
      title: 'React Essentials',
      author: 'Jordan Walke',
      category: 'Web Development',
      price: 549,
      rating: 4.5,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=React'
    },

    {
      id: 5,
      title: 'Spring Boot Guide',
      author: 'Rod Johnson',
      category: 'Backend',
      price: 650,
      rating: 4.9,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=Spring'
    },

    {
      id: 6,
      title: 'C Programming',
      author: 'Dennis Ritchie',
      category: 'Programming',
      price: 350,
      rating: 4.4,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=C'
    },

    {
      id: 7,
      title: 'Data Structures',
      author: 'Mark Allen Weiss',
      category: 'Computer Science',
      price: 450,
      rating: 4.8,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=DS'
    },

    {
      id: 8,
      title: 'Algorithms Made Easy',
      author: 'Narasimha Karumanchi',
      category: 'Computer Science',
      price: 550,
      rating: 4.7,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=AMEasy'
    },

    {
      id: 9,
      title: 'HTML & CSS',
      author: 'Jon Duckett',
      category: 'Web Design',
      price: 399,
      rating: 4.5,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=HTMLCSS'
    },

    {
      id: 10,
      title: 'JavaScript Mastery',
      author: 'Kyle Simpson',
      category: 'JavaScript',
      price: 699,
      rating: 4.8,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=JavaScript'
    },

    {
      id: 11,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      category: 'Software Engineering',
      price: 799,
      rating: 5.0,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=CC'
    },

    {
      id: 12,
      title: 'Database Management Systems',
      author: 'Raghu Ramakrishnan',
      category: 'Database',
      price: 599,
      rating: 4.6,
      stock: 'In Stock',
      image: 'https://placehold.co/300x400?text=DBMS'
    }

  ];
  getBookById(id: number): Book | undefined {
  return this.books.find(book => book.id === id);
}

}