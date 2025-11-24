import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonButton,
  IonContent,
  IonList,
  IonItem,
  IonThumbnail,
  IonImg,
  IonLabel
} from '@ionic/angular/standalone';

import { RouterModule, RouterLink } from '@angular/router';


import { FormatoFechaPipe } from '../../pipes/formatofecha';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.page.html',
  styleUrls: ['./listado.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    RouterLink,

    
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonButton,
    IonContent,
    IonList,
    IonItem,
    IonThumbnail,
    IonImg,
    IonLabel,

   
    FormatoFechaPipe
  ]
})
export class ListadoPage implements OnInit {

  publicaciones: any[] = [];
  mascotas: any[] = [];
  documentos: any[] = [];

  constructor() {}

  ngOnInit() {
    
    this.publicaciones = JSON.parse(localStorage.getItem('publicaciones') || '[]');

    
    this.mascotas = this.publicaciones.filter(p => p.tipo === 'mascota');
    this.documentos = this.publicaciones.filter(p => p.tipo === 'documento');
  }

  confirmarEliminar(id: number) {
    if (!confirm('¿Eliminar esta publicación?')) return;

    
    this.publicaciones = this.publicaciones.filter(p => p.id !== id);
    localStorage.setItem('publicaciones', JSON.stringify(this.publicaciones));

    
    this.mascotas = this.publicaciones.filter(p => p.tipo === 'mascota');
    this.documentos = this.publicaciones.filter(p => p.tipo === 'documento');
  }
}