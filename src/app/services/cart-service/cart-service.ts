
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = 'https://localhost:7201/api/Carts';

  constructor(private http: HttpClient) {}

  getCarts(): Observable<any> {
    return this.http.get<any>(this.apiUrl);
  }

  getCartById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  postCart(cart: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, cart);
  }

  putCart(id: number): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, {});
  }

  deleteCart(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
