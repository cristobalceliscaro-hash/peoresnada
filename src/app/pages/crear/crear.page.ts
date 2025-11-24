import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonImg,
  IonText,
  IonIcon
} from '@ionic/angular/standalone';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-crear',
  templateUrl: './crear.page.html',
  styleUrls: ['./crear.page.scss'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonImg,
    IonText,
    IonIcon
  ]
})
export class CrearPage implements OnInit {

  tipo: string = '';
  form!: FormGroup;
  foto: string | null = null;
  placeholderTitulo: string = '';

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private router: Router
  ) {}

  ngOnInit() {

    this.tipo = this.route.snapshot.queryParamMap.get('tipo') ?? '';

    this.placeholderTitulo =
      this.tipo === 'documento'
        ? 'Ej: Documento encontrado'
        : 'Ej: Mascota perdida';

    this.form = this.fb.group({
      titulo: ['', [Validators.required, Validators.minLength(5)]],
      descripcion: ['', [Validators.required, Validators.minLength(20)]],
    });
  }

  // 📷 Capturar foto con la cámara real
  async tomarFoto() {
    const imagen = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Camera
    });

    this.foto = imagen.dataUrl!;
  }

  // 🖼 Seleccionar imagen desde la galería o explorador de archivos
  async seleccionarGaleria() {
    const imagen = await Camera.getPhoto({
      quality: 90,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Photos // galería o archivos
    });

    this.foto = imagen.dataUrl!;
  }

  // 💾 Guardar publicación
  guardar() {
    if (this.form.invalid || !this.foto) return;

    const nuevaPublicacion = {
      id: Date.now(),
      titulo: this.form.value.titulo,
      descripcion: this.form.value.descripcion,
      tipo: this.tipo,
      fecha: new Date().toISOString(),
      imagen: this.foto
    };

    const almacenadas = JSON.parse(localStorage.getItem('publicaciones') || '[]');
    almacenadas.push(nuevaPublicacion);
    localStorage.setItem('publicaciones', JSON.stringify(almacenadas));

    this.router.navigate(['/listado']);
  }
}