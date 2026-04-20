import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para directivas dinámicas
import { HealthStatusService } from '../../service/health-status-service';
import { SystemResponse } from '../../interface/SystemResponse';

@Component({
  selector: 'app-status',
  standalone: true,
  imports: [CommonModule], // Agregado para soportar [class] y @if
  templateUrl: './status.html',
  styleUrl: './status.css',
})
export class Status {
  private api = inject(HealthStatusService);
  
  // Signals para controlar la UI
  data = signal<SystemResponse | null>(null);
  error = signal<string | null>(null);

  constructor() {
    this.refresh();
  }

  refresh() {
    // Limpiamos estados para mostrar el spinner de carga
    this.error.set(null);
    this.data.set(null);

    this.api.getStatus().subscribe({
      next: (res) => {
        this.data.set(res);
        this.error.set(null);
      },
      error: (err) => {
        console.error('Error en Status Report:', err);
        this.error.set('Error crítico: No se pudo obtener el reporte del sistema.');
        this.data.set(null);
      }
    });
  }
}