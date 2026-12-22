import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PortfolioData } from '../models/portfolio.models';

@Injectable({
  providedIn: 'root'
})
export class PortfolioService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = environment.apiBaseUrl.replace(/\/$/, '');

  getPortfolio(): Observable<PortfolioData> {
    return this.http.get<PortfolioData>(`${this.apiBase}/api/portfolio`);
  }

  getResumeUrl(endpoint = '/api/portfolio/resume'): string {
    return `${this.apiBase}${endpoint}`;
  }
}
