import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {

  constructor(private router: Router) {}

  placeOrder(): void {

    alert('Order Placed Successfully!');

    this.router.navigate(['/orders']);

  }

}