import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CartService } from '../service/cart.service';  // ✅ correct path & name
import { Router } from 'express';

@Component({
  selector: 'app-product-category',
  standalone: true,  // ✅ add this for standalone component
  imports: [CommonModule, HttpClientModule, FormsModule , RouterModule],
  templateUrl: './product-category.html',
  styleUrls: ['./product-category.scss'], // ✅ change "styleUrl" → "styleUrls"
})
export class ProductCategory {
  categoryName: string = '';
  products: any[] = [];
  loading = true;
  searchQuery: string = '';

  constructor(
    private route: ActivatedRoute, 
    private http: HttpClient,
    private cartService: CartService ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.categoryName = params['name'];
      this.fetchProducts();
    });
  }

  // 🟢 Fetch products by category
  fetchProducts() {
    this.loading = true;
    fetch(`https://dummyjson.com/products/category/${this.categoryName}`)
      .then((res) => res.json())
      .then((data) => {
        this.products = data.products;
        this.loading = false;
      })
      .catch((err) => {
        console.error('Product fetch error:', err);
        this.loading = false;
      });
  }

  // 🟢 Search products
  onSearch() {
    if (!this.searchQuery.trim()) return;
    this.http
      .get(`https://dummyjson.com/products/search?q=${this.searchQuery}`)
      .subscribe({
        next: (res: any) => {
          this.products = res.products;
        },
        error: (err) => console.error('Search error:', err),
      });
  }

  addToCart(product: any) {
    const userId = 'user1'; // You can make it dynamic based on login

    const payload = {
      userId,
      product: {
        productId: product.id,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
    };

    this.http.post('http://localhost:3000/api/cart/add', payload)
      .subscribe({
        next: () => alert(`${product.title} added to cart!`),
        error: (err) => console.error('Error adding to cart', err),
      });
  }
  
}
