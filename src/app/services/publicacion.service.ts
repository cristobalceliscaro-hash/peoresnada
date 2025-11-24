import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

export interface Publicacion {
  id: number;
  tipo: 'mascota' | 'documento';
  titulo: string;
  descripcion: string;
  imagen: string;
  fecha: string;
}

@Injectable({
  providedIn: 'root'
})
export class PublicationsService {

  private key = 'publicaciones';

  constructor() {}

  async obtenerPublicaciones(): Promise<Publicacion[]> {
    const { value } = await Preferences.get({ key: this.key });
    return value ? JSON.parse(value) : [];
  }

  async agregarPublicacion(pub: Publicacion) {
    const pubs = await this.obtenerPublicaciones();
    pubs.push(pub);

    await Preferences.set({
      key: this.key,
      value: JSON.stringify(pubs)
    });
  }

  async eliminarPublicacion(id: number) {
    const pubs = await this.obtenerPublicaciones();
    const filtradas = pubs.filter(p => p.id !== id);

    await Preferences.set({
      key: this.key,
      value: JSON.stringify(filtradas)
    });
  }
}