import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SalesReport } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class ReportService {
  private apiUrl = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  getSalesReport(): Observable<SalesReport> {
    return this.http.get<SalesReport>(`${this.apiUrl}/sales`);
  }

  downloadCSV(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/sales/download`, { responseType: 'blob' });
  }
  downloadPDF(): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/sales/download/pdf`, { responseType: 'blob' });
  }
}