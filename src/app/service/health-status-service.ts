import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SystemResponse } from '../interface/SystemResponse';
import { environment } from '../../environments/environment';

interface Env {
  production: boolean;
  apiUrl: string;
}

@Injectable({
  providedIn: 'root',
})
export class HealthStatusService {
  private http = inject(HttpClient);
  private readonly baseUrl = environment.apiUrl;

  healthData = signal<SystemResponse | null>(null);
  statusData = signal<SystemResponse | null>(null);

  getHealth() {
    return this.http.get<SystemResponse>(`${this.baseUrl}/actuator/health`);
  }

  getStatus() {
    return this.http.get<SystemResponse>(`${this.baseUrl}/status`);
  }
}
