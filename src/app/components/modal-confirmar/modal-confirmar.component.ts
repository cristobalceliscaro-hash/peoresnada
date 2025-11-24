import { Component, Input } from '@angular/core';
import { IonicModule, ModalController } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal-confirmar',
  standalone: true,
  imports: [CommonModule, IonicModule],
  templateUrl: './modal-confirmar.component.html',
  styleUrls: ['./modal-confirmar.component.scss'],
})
export class ModalConfirmarComponent {

  @Input() mensaje: string = '¿Confirmar acción?';

  constructor(private modalCtrl: ModalController) {}

  cancelar() {
    this.modalCtrl.dismiss(false);  // devuelve "false"
  }

  confirmar() {
    this.modalCtrl.dismiss(true);   // devuelve "true"
  }
}
