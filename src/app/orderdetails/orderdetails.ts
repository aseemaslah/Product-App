import { Component, Inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-orderdetails',
  standalone: true,
  imports: [CommonModule,RouterModule],
  templateUrl: './orderdetails.html',
  styleUrls: ['./orderdetails.scss']
})
export class Orderdetails {
  order: any = null;
  isBrowser = false;

  constructor(private router: Router, @Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    const nav = this.router.getCurrentNavigation();
    this.order = nav?.extras?.state?.['order'] || null;

    // ✅ Optional: If reloaded, fetch from localStorage
    if (!this.order && this.isBrowser) {
      const saved = localStorage.getItem('lastOrder');
      if (saved) {
        this.order = JSON.parse(saved);
      }
    }

    // ✅ Save for reload persistence
    if (this.isBrowser && this.order) {
      localStorage.setItem('lastOrder', JSON.stringify(this.order));
    }
  }
}
