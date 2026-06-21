import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Drug } from '../models/drug.model';

@Injectable({ providedIn: 'root' })
export class DrugService {
  private apiUrl = `${environment.apiUrl}/drugs`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Drug[]> {
    return this.http.get<Drug[]>(`${this.apiUrl}/all`);
  }

  getById(id: number): Observable<Drug> {
    return this.http.get<Drug>(`${this.apiUrl}/view/${id}`);
  }

  add(drug: Drug): Observable<Drug> {
    return this.http.post<Drug>(`${this.apiUrl}/add`, drug);
  }

  update(id: number, drug: Drug): Observable<Drug> {
    return this.http.put<Drug>(`${this.apiUrl}/update/${id}`, drug);
  }

  delete(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/delete/${id}`, { responseType: 'text' });
  }
}