import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Order, OrderRequest } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  placeOrder(req: OrderRequest): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, req);
  }

  getAll(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  getByDoctor(email: string): Observable<Order[]> {
    return this.http.get<Order[]>(`${this.apiUrl}/doctor`, { params: { email } });
  }

  verify(id: number): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/${id}/verify`, {});
  }

  pickup(id: number): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/${id}/pickup`, {});
  }
}