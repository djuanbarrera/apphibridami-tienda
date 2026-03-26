import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon, IonGrid, IonRow, IonCol, IonImg } from '@ionic/angular/standalone';
import { PhotoService } from '../services/photo';
import { addIcons } from 'ionicons';
import { camera } from 'ionicons/icons';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tab3',
  templateUrl: 'tab3.page.html',
  styleUrls: ['tab3.page.scss'],
  standalone: true,
  imports: [IonImg, IonHeader, IonToolbar, IonTitle, IonContent, IonFab, IonFabButton, IonIcon, IonGrid, IonRow, IonCol, CommonModule]
})
export class Tab3Page {
  // CHANGE: Update constructor to include `photoService`
  constructor(public photoService: PhotoService) {
    addIcons({camera});
  }

  // CHANGE: Add `addNewToGallery()` method
  addPhotoToGallery() {
    this.photoService.addNewToGallery();
  }
}
/*export class Tab2Page implements OnInit {

  // El ChangeDetectorRef es nuestro "despertador" para Angular
  constructor(public photoService: PhotoService, private cdr: ChangeDetectorRef) {
    addIcons({ camera });
  }

  async ngOnInit() {
    // Cargamos las fotos al inicio
    await this.photoService.loadSaved();
  }

  async addPhotoToGallery() {
    // 1. Tomamos y guardamos la foto
    await this.photoService.addNewToGallery();
    
    // 2. ¡MAGIA! Le gritamos a la pantalla que se actualice AHORA MISMO
    this.cdr.detectChanges(); 
  }
}*/