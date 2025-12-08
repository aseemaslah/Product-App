import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss'],
})
export class Cart implements OnInit {
  carts: any[] = [];
  loading = false;
  error: string | null = null;
  userId = 'user1';
  searchQuery: string = '';
  categories: any[]= [];

  constructor(private http: HttpClient , private router: Router ,private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.fetchCarts();
    this.fetchCategories();
  }

  // ✅ Fetch Cart Data
  fetchCarts() {
    this.loading = true;
    this.error = null;

    this.http.get(`http://localhost:3000/api/cart/${this.userId}`).subscribe({
      next: (res: any) => {
        if (res && res.items && res.items.length > 0) {
          this.carts = [
            {
              products: res.items,
              totalProducts: res.items.length,
              total: res.items.reduce(
                (sum: number, i: any) => sum + i.price * i.quantity,
                0
              ),
            },
          ];
        } else {
          this.carts = [];
        }
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error('Error fetching cart:', err);
        this.error = 'Failed to load cart. Please try again.';
        this.loading = false;
      },
    });
  }
   fetchCategories() {
    this.http.get('https://dummyjson.com/products/category-list').subscribe({
      next: (res: any) => {
        this.categories = res.map((cat: string, i: number) => ({
          id: i,
          name: cat,
          icon: 'bi bi-box-fill',
        }));
        this.cdr.markForCheck();
      },
      error: (err) => console.error('Error loading categories:', err),
    });
  }

  // ✅ Remove Item
  removeItem(productId: string) {
    this.http
      .delete(`http://localhost:3000/api/cart/${this.userId}/${productId}`)
      .subscribe({
        next: () => this.fetchCarts(),
        error: (err) => console.error('Error removing item:', err),
      });
  }

  // ✅ Add Again
  addAgain(product: any) {
    const payload = {
      userId: this.userId,
      product: {
        productId: product.productId,
        title: product.title,
        price: product.price,
        thumbnail: product.thumbnail,
      },
    };

    this.http.post('http://localhost:3000/api/cart/add', payload).subscribe({
      next: () => {
        this.fetchCarts();

      },
      error: (err) => console.error('Error adding again:', err),
    });
  }

  // ✅ Update Quantity
  updateQuantity(item: any, change: number) {
    const newQty = item.quantity + change;
    if (newQty < 1) return;

    const payload = {
      userId: this.userId,
      productId: item.productId,
      quantity: newQty,
    };

    this.http.put('http://localhost:3000/api/cart/update', payload).subscribe({
      next: () => this.fetchCarts(),
      error: (err) => console.error('Failed to update quantity:', err),
    });
  }
  decreaseQuantity(productId: string) {
  this.http
    .put(`http://localhost:3000/api/cart/${this.userId}/${productId}/decrease`, {})
    .subscribe({
      next: (res: any) => {
        const updatedCart = res.cart;
        if (updatedCart) {
          this.carts = [updatedCart];
        }
      },
      error: (err) => console.error('Error decreasing quantity:', err),
    });
}

  // ✅ Search (optional)
  onSearch() {
    if (!this.searchQuery.trim()) return;
    this.http
      .get(`https://dummyjson.com/products/search?q=${this.searchQuery}`)
      .subscribe({
        next: (res: any) => {
          this.carts = res.products;
          this.cdr.markForCheck();
        },
        error: (err) => console.error('Search error:', err),
      });
  }

      goToPurchase(carts: any) {
        localStorage.setItem('purchaseCart', JSON.stringify(this.carts));
  this.router.navigate(['/purchase'], { state: { cart: this.carts[0] } });
  }


}
