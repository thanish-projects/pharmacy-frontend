import { Component, OnInit } from '@angular/core';
import { DrugService } from '../../../core/services/drug.service';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';
import { Drug } from '../../../core/models/drug.model';
import { OrderRequest } from '../../../core/models/order.model';

@Component({
  selector: 'app-doctor-drugs',
  templateUrl: './drugs.component.html',
  standalone: false
})
export class DoctorDrugsComponent implements OnInit {
  drugs: Drug[] = [];
  selectedDrug: Drug | null = null;
  orderQuantity: number = 1;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(
    private drugService: DrugService,
    private orderService: OrderService,
    private auth: AuthService
  ) {}

  ngOnInit(): void {
    this.loadCatalog();
  }

  loadCatalog(): void {
    this.drugService.getAll().subscribe({
      next: (data) => this.drugs = data,
      error: () => this.errorMessage = 'Failed to load medicine list.'
    });
  }

  openOrderModal(drug: Drug): void {
    this.selectedDrug = drug;
    this.orderQuantity = 1;
    this.successMessage = '';
    this.errorMessage = '';
  }

  submitOrder(): void {
    if (!this.selectedDrug || !this.selectedDrug.id) return;
    
    if (this.orderQuantity > this.selectedDrug.stock) {
      this.errorMessage = 'Requested quantity exceeds available inventory stock!';
      return;
    }

    const request: OrderRequest = {
      drugId: this.selectedDrug.id,
      quantity: this.orderQuantity,
      doctorEmail: this.auth.getEmail()
    };

    this.orderService.placeOrder(request).subscribe({
      next: () => {
        this.successMessage = 'Order tracking request submitted successfully!';
        this.loadCatalog(); // Refresh remaining stock numbers
        this.selectedDrug = null;
      },
      error: () => this.errorMessage = 'Failed to process order request.'
    });
  }
}