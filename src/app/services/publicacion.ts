import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root',
})
export class PublicacionService {

  private key = 'publicaciones';
  private lista: any[] = [];

  constructor() {
    this.cargarPublicaciones();
  }

  
  async cargarPublicaciones() {
    const data = await Preferences.get({ key: this.key });
    this.lista = data.value ? JSON.parse(data.value) : [];
  }

  
  async obtenerPublicaciones() {
    await this.cargarPublicaciones();
    return this.lista;
  }

  
  async agregarPublicacion(pub: any) {
    await this.cargarPublicaciones();
    this.lista.push(pub);

    await Preferences.set({
      key: this.key,
      value: JSON.stringify(this.lista),
    });
  }

  
  async eliminarPublicacion(id: number) {
    await this.cargarPublicaciones();
    this.lista = this.lista.filter((p) => p.id !== id);

    await Preferences.set({
      key: this.key,
      value: JSON.stringify(this.lista),
    });
  }
}