import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

// Importar componentes standalone de Ionic
import {
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonCardContent,
  IonImg,
  IonButton
} from '@ionic/angular/standalone';

// Pipe para formatear fecha
import { FormatoFechaPipe } from '../../pipes/formatofecha';

@Component({
  selector: 'app-publicacion-card',
  standalone: true,
  templateUrl: './publicacion-card.component.html',
  styleUrls: ['./publicacion-card.component.scss'],
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonButton,
    FormatoFechaPipe
  ]
})
export class PublicacionCardComponent {

  @Input() publicacion: any;
  @Output() eliminar = new EventEmitter<any>();

  borrar() {
    this.eliminar.emit(this.publicacion);
  }
}