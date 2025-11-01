import { Injectable } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // private apiUrl = 'https://dummyjson.com/carts';

  // constructor(private http: HttpClient) {}

  // addToCart(userId: number, productId: number, quantity: number = 1): Observable<any> {
  //   const body = {
  //     userId: userId,
  //     products: [{ id: productId, quantity: quantity }]
  //   };
  //   return this.http.post(`${this.apiUrl}/add`, body);
  // }

  // getUserCart(userId: number): Observable<any> {
  //   return this.http.get(`${this.apiUrl}/user/${userId}`);
  // }

  // deleteCart(cartId: number): Observable<any> {
  //   return this.http.delete(`${this.apiUrl}/${cartId}`);
  // }
}
