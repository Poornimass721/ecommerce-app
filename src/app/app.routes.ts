import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Books } from './components/books/books';
import { BookDetails } from './components/book-details/book-details';
import { Cart } from './components/cart/cart';
import { Checkout } from './components/checkout/checkout';
import { Orders } from './components/orders/orders';
import { AdminComponent } from './components/admin/admin.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  {
    path: '',
      redirectTo: 'login',
  pathMatch: 'full'
  },
  {
    path: 'books',
    component: Books
  },
  {
    path: 'book-details/:id',
    component: BookDetails
  },
  {
    path: 'cart',
    component: Cart
  },
  {
    path: 'checkout',
    component: Checkout
  },
  {
    path: 'orders',
    component: Orders
  },
  {
    path: 'admin',
    component: AdminComponent
  },
   {
  path: 'login',
  component: LoginComponent
},
  {
    path: '**',
    redirectTo: '',
    pathMatch: 'full'
  },
 ];