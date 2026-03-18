import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent, IonText } from '@ionic/angular/standalone';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonLabel, IonInput, IonButton, IonCard, IonCardContent, IonText]
})
export class Tab1Page implements OnInit {
  // Credenciales de prueba obligatorias para la API reqres.in
    public user = {
    username: 'Admin',
    password: '1234'
  };
  
  public savedToken: string | null = null;
  public isLoading: boolean = false;

  constructor(private authService: AuthService) {}

  async ngOnInit() {
    // Al abrir la pestaña, revisamos si ya hay un token guardado
    this.checkToken();
  }

  async checkToken() {
    this.savedToken = await this.authService.getToken();
  }

  async login() {
    this.isLoading = true;
    // Consumimos el servicio API REST
    const success = await this.authService.login(this.user);
    
    if (success) {
      await this.checkToken(); // Actualizamos la vista con el nuevo token
    } else {
      alert('Error en el login. Verifica las credenciales.');
    }
    this.isLoading = false;
  }

  async logout() {
    await this.authService.logout();
    this.savedToken = null;
  }
}