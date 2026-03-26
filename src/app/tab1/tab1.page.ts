import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, 
  IonInput, IonButton, IonCard, IonCardContent, IonText,
  IonGrid, IonRow, IonCol, IonCardHeader, IonCardSubtitle, IonCardTitle, IonSearchbar } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth';
import { CartService } from '../services/cart'; // Importamos el de la tienda
import { ToastController } from '@ionic/angular/standalone';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [IonSearchbar, 
    CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, 
    IonContent, IonItem, IonLabel, IonInput, IonButton, IonCard, 
    IonCardContent, IonGrid, IonRow, IonCol,
    IonCardHeader, IonCardTitle
  ]
})
export class Tab1Page implements OnInit {
  public user = { username: 'Admin', password: '1234' };
  public products: any[] = []; // Para los productos
  public savedToken: string | null = null;
  public isLoading: boolean = false;

  constructor(
    private authService: AuthService,
    private cartService: CartService,// Inyectamos el servicio de la tienda
    private toastController: ToastController
  ) {}

  async ngOnInit() {
    await this.checkToken();
  }

  async checkToken() {
    this.savedToken = await this.authService.getToken();
    if (this.savedToken) {
      this.loadProducts(); // Si ya está logueado, cargamos la tienda
    }
  }

 loadProducts() {
  this.cartService.getProducts().subscribe((data) => {
    this.allProducts = data; // Guardamos copia
    this.products = data;
  });
}


  async login() {
    this.isLoading = true;
    const success = await this.authService.login(this.user);
    if (success) {
      await this.checkToken();
    } else {
      alert('Error en el login.');
    }
    this.isLoading = false;
  }

  async logout() {
    await this.authService.logout();
    this.savedToken = null;
    this.products = []; // Limpiamos productos al salir
  }

async mostrarToast(mensaje: string) {
  const toast = await this.toastController.create({
    message: mensaje,
    duration: 1500,
    position: 'bottom',
    color: 'dark'
  });
  await toast.present();
}

// 3. Cambia tu función agregar por esto:
agregar(p: any) {
  this.cartService.addToCart(p);
  this.mostrarToast('¡' +  ' añadido!'); // ¡Adiós alert!
}
public allProducts: any[] = []; // Copia original
// ...

buscar(event: any) {
  const texto = event.target.value.toLowerCase();
  this.products = this.allProducts.filter(p => {
    return p.title.toLowerCase().includes(texto);
  });
}
}