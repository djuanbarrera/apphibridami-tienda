import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  // Esta es la URL de donde sacaremos los productos
  private apiUrl = 'https://fakestoreapi.com/products';
  
  // Aquí guardaremos los productos que el usuario vaya comprando
  private cart: any[] = [];

  constructor(private http: HttpClient) { }

  // Esta es la función que te marcaba error en rojo
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Funciones para el carrito
  getCart() {
    return this.cart;
  }

  addToCart(product: any) {
    this.cart.push(product);
  }

  getCartTotal() {
    return this.cart.reduce((acc, prod) => acc + prod.price, 0);
  }
  clearCart() {
  this.cart = [];
  return this.cart;
}
}
