import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para [class] y otras directivas
import { HealthStatusService } from '../../service/health-status-service';
import { SystemResponse } from '../../interface/SystemResponse';

@Component({
  selector: 'app-health',
  standalone: true,
  // Agregamos CommonModule para que las clases dinámicas de Tailwind funcionen
  imports: [CommonModule], 
  templateUrl: './health.html',
  styleUrl: './health.css',
})
export class Health {
  private api = inject(HealthStatusService);
  
  // Signals para el estado de la vista
  data = signal<SystemResponse | null>(null);
  error = signal<string | null>(null); // Signal para capturar el error

  constructor() {
    this.refresh();
  }

  refresh() {
    // Resetear estados antes de la nueva consulta
    this.error.set(null);
    this.data.set(null); 

    this.api.getHealth().subscribe({
      next: (res) => {
        this.data.set(res);
        this.error.set(null);
      },
      error: (err) => {
        console.error('Error de conexión:', err);
        this.error.set('No se pudo establecer conexión con el microservicio.');
        this.data.set(null);
      }
    });
  }
}