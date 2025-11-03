import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-purchase',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './purchase.html',
  styleUrls: ['./purchase.scss'],
})
export class Purchase {
  cartItems: any[] = [];
  isBrowser = false;

  // 🧾 Form data model
  purchaseData = {
    name: '',
    phone: '',
    houseNo: '',
    locality: '',
    country: '',
    state: '',
    district: '',
    pincode: ''
  };

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {
    // ✅ Detect browser environment
    this.isBrowser = isPlatformBrowser(this.platformId);

    // ✅ Retrieve data from navigation state
    const nav = this.router.getCurrentNavigation();
    const stateCart = nav?.extras?.state?.['cart'];

    if (stateCart && stateCart.products) {
      this.cartItems = stateCart.products;
    } else if (this.isBrowser) {
      // ✅ Fallback: Load from localStorage
      const savedCart = localStorage.getItem('purchaseCart');
      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        this.cartItems = parsed[0]?.products || [];
      }
    }
  }

  // 🧮 Calculate subtotal
  get subtotal() {
    return this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // 🧮 Calculate total
  get total() {
    return this.subtotal;
  }
  

  // 🛒 Handle purchase
  onPurchase() {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
      const orderData = {
    customer: this.purchaseData,
    products: this.cartItems,
    total: this.total
  };

    // ✅ Optional: Display form data in console (for debugging)
    console.log('Purchase details:', this.purchaseData);
    console.log('Cart:', this.cartItems);

    alert('🎉 Your order has been placed successfully!');

    // ✅ Clear local storage cart after purchase
    if (this.isBrowser) {
      localStorage.removeItem('purchaseCart');
    }

    // ✅ Navigate to order confirmation page
  this.router.navigate(['/orderdetails'], { state: { order: orderData } });
}
}