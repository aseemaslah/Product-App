import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule ,RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss'],
})
export class Home {
  searchQuery: string = '';
  currentSlide = 0;
  autoPlayInterval: any;

  slides = [
    {
      title: 'Empowering Mobility and Innovation',
      subtitle: 'Discover cutting-edge accessories for your lifestyle',
      image: 'banner1.jpg',
      gradient: 'linear-gradient(135deg, #0d7377 0%, #14b8a6 100%)',
    },
    {
      title: 'Premium Quality Accessories',
      subtitle: 'Elevate your tech experience with our curated collection',
      image: 'banner2.jpg',
      gradient: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
    },
    {
      title: 'Innovation at Your Fingertips',
      subtitle: 'Smart solutions for modern living',
      image: 'banner3.jpg',
      gradient: 'linear-gradient(135deg, #047857 0%, #10b981 100%)',
    },
  ];

  showcaseProducts: any[] = [];
  categories: any[] = [];
  products: any[] = [];

  constructor(private http: HttpClient , private router: Router) {}

  ngOnInit() {
    this.fetchCategories();
    this.fetchProducts();
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.stopAutoPlay();
  }

  // 🟢 Fetch Categories (from DummyJSON)
  fetchCategories() {
    this.http.get('https://dummyjson.com/products/category-list').subscribe({
      next: (res: any) => {
        this.categories = res.map((cat: string, i: number) => ({
          id: i,
          name: cat,
          icon: 'bi bi-box-fill',
        }));
      },
      error: (err) => console.error('Error loading categories:', err),
    });
  }

  // 🟢 Fetch Products (from DummyJSON)
  fetchProducts() {
    this.http.get('https://dummyjson.com/products?limit=9').subscribe({
      next: (res: any) => {
        this.showcaseProducts = res.products.map((p: any) => ({
          name: p.title,
          image: p.thumbnail,
          price: p.price,
        }));
      },
      error: (err) => console.error('Error loading products:', err),
    });
    // this.http.get('https://dummyjson.com/products?limit=20').subscribe({
    //   next: (res: any) => {
    //     this.products = res.products.map((p: any) => ({
    //       name: p.title,
    //       image: p.thumbnail,
    //       price: p.price,
    //     }));
    //   },
    //   error: (err) => console.error('Error loading products:', err),
    // });
  }
  

  // 🟢 Search products
  onSearch() {
    if (!this.searchQuery.trim()) return;
    this.http
      .get(`https://dummyjson.com/products/search?q=${this.searchQuery}`)
      .subscribe({
        next: (res: any) => {
          this.showcaseProducts = res.products;
        },
        error: (err) => console.error('Search error:', err),
      });
  }

  // 🟢 Category selection
  selectCategory(category: any) {
    console.log('Selected category:', category.name);
    this.http
      .get(`https://dummyjson.com/products/category-list${category.name}`)
      .subscribe({
        next: (res: any) => {
          this.showcaseProducts = res.products;
        },
        error: (err) => console.error('Category fetch error:', err),
      });
  }

  // 🟢 Auto-rotating banner
  startAutoPlay() {
    this.autoPlayInterval = setInterval(() => this.nextSlide(), 5000);
  }

  stopAutoPlay() {
    if (this.autoPlayInterval) clearInterval(this.autoPlayInterval);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  prevSlide() {
    this.currentSlide =
      this.currentSlide === 0 ? this.slides.length - 1 : this.currentSlide - 1;
  }

  goToSlide(index: any) {
    this.currentSlide = index;
    this.stopAutoPlay();
    this.startAutoPlay();
  }
    goToCategory(category: any) {
  this.router.navigate(['/product-category', category.name]);
  }
}
