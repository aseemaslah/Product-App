import { Component, NgModule } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, NgModel, NgModelGroup } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule, HttpClientModule],
  templateUrl: './purchase.html',
  styleUrls: ['./purchase.scss'],
})
export class Purchase{
  cartItems = [
  { title: 'iPhone 14', price: 999, quantity: 1, },
  { title: 'AirPods', price: 199, quantity: 2,  }
];

  constructor(private http: HttpClient , private router: Router) {}


get subtotal() {
  return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

get total() {
  return this.subtotal; // add tax/shipping if needed
}

onPurchase() {
  alert('Your order has been placed successfully!');
}


}
