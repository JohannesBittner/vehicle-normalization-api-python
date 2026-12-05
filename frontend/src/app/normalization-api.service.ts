import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { VehicleRequest, VehicleResponse } from './vehicle.models';

@Injectable({ providedIn: 'root' })
export class NormalizationApiService {
  private readonly http = inject(HttpClient);
  // Feste Adresse für die lokale Entwicklung; für den Betrieb hinter nginx wäre ein Proxy oder eine Umgebungsvariable besser.
  private readonly baseUrl = 'http://127.0.0.1:8000';

  normalize(request: VehicleRequest) {
    return this.http.post<VehicleResponse>(`${this.baseUrl}/normalize`, request);
  }

  health() {
    return this.http.get<{ status: string }>(`${this.baseUrl}/health`);
  }
}
