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
    return this.http.get<SystemResponse>(`http://localhost:8080/api/user/health`);
  }

  getStatus() {
    return this.http.get<SystemResponse>(`http://localhost:8080/api/user/status`);
  }
}
