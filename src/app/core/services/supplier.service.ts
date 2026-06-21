import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Supplier } from '../models/supplier.model';

@Injectable({ providedIn: 'root' })
export class SupplierService { // <-- This makes sure 'SupplierService' is properly exported
  private apiUrl = `${environment.apiUrl}/suppliers`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(`${this.apiUrl}/all`);
  }

  getById(id: number): Observable<Supplier> {
    return this.http.get<Supplier>(`${this.apiUrl}/view/${id}`);
  }

  add(s: Supplier): Observable<Supplier> {
    return this.http.post<Supplier>(`${this.apiUrl}/add`, s);
  }

  update(id: number, s: Supplier): Observable<Supplier> {
    return this.http.put<Supplier>(`${this.apiUrl}/update/${id}`, s);
  }

  delete(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`, { responseType: 'text' });
  }
}