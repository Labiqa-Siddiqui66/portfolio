import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, EMPTY } from 'rxjs';
import { retry } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { PortfolioData } from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = this.normalizeBaseUrl(environment.apiBaseUrl);

  hasConfiguredApi(): boolean {
    return this.apiBase.length > 0;
  }

  getPortfolio(): Observable<PortfolioData> {
    if (!this.hasConfiguredApi()) {
      return EMPTY;
    }

    return this.http.get<PortfolioData>(`${this.apiBase}/api/portfolio`).pipe(
      retry({ count: 2, delay: 4000 })
    );
  }

  getResumeUrl(endpoint = '/api/portfolio/resume'): string {
    if (!endpoint) {
      return '/Labiqa_Siddiqui_CV.pdf';
    }
    if (endpoint.startsWith('http://') || endpoint.startsWith('https://')) {
      return endpoint;
    }
    if (endpoint.startsWith('/api/') && this.hasConfiguredApi()) {
      return `${this.apiBase}${endpoint}`;
    }
    return endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  }

  private normalizeBaseUrl(raw: string): string {
    const trimmed = (raw || '').trim().replace(/\/+$/, '');
    if (!trimmed || trimmed === '__API_BASE_URL__') {
      return '';
    }
    return trimmed;
  }
}
