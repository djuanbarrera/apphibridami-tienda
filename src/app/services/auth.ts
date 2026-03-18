import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  // Autenticación simulada para aceptar el usuario "Admin"
  async login(credentials: any) {
    try {
      // Verificamos tus credenciales personalizadas
      if (credentials.username === 'Admin' && credentials.password === '1234') {
        
        // Generamos un Token JWT simulado (visualmente idéntico a uno real)
        const fakeToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6IkFkbWluIiwicm9sZSI6IkFkbWluaXN0cmFkb3IiLCJpYXQiOjE3MTAwMDAwMDB9.7_Proyecto_Ionic_Firma_Secreta_1234567890_JWT";

        // Lo guardamos en el almacenamiento local de Android/Web
        await Preferences.set({
          key: 'jwt_token',
          value: fakeToken
        });
        
        return true; // Login exitoso
      }
      
      return false; // Login fallido (credenciales incorrectas)

    } catch (error) {
      console.error('Error en la autenticación', error);
      return false;
    }
  }

  // Recuperar el token almacenado
  async getToken() {
    const { value } = await Preferences.get({ key: 'jwt_token' });
    return value;
  }

  // Cerrar sesión
  async logout() {
    await Preferences.remove({ key: 'jwt_token' });
  }
}