import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, 
  IonItem, IonLabel, IonThumbnail, IonButton, IonFooter, IonText 
} from '@ionic/angular/standalone';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: true,
  imports: [
    CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, 
    IonList, IonItem, IonLabel, IonThumbnail, IonButton, IonFooter, IonText
  ]
})
export class Tab2Page {
  public cartItems: any[] = [];
  public total: number = 0;

  constructor(private cartService: CartService) {}

  // Usamos ionViewWillEnter para que el carrito se actualice 
  // cada vez que el usuario entre a esta pestaña
  ionViewWillEnter() {
    this.cartItems = this.cartService.getCart();
    this.total = this.cartService.getCartTotal();
  }

  vaciar() {
    this.cartItems = this.cartService.clearCart();
    this.total = 0;
  }
}