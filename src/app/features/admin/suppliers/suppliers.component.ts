import { Component, OnInit } from '@angular/core';
import { SupplierService } from '../../../core/services/supplier.service';
import { Supplier } from '../../../core/models/supplier.model';

@Component({
  selector: 'app-admin-suppliers',
  templateUrl: './suppliers.component.html',
  standalone: false
})
export class AdminSuppliersComponent implements OnInit {
  suppliers: Supplier[] = [];
  currentSupplier: Supplier = this.resetForm();
  isEditMode: boolean = false;
  feedbackMessage: string = '';

  constructor(private supplierService: SupplierService) {}

  ngOnInit(): void {
    this.refreshSuppliers();
  }

  refreshSuppliers(): void {
    this.supplierService.getAll().subscribe({
      next: (res) => this.suppliers = res,
      error: () => this.feedbackMessage = 'Unable to fetch manufacturing partners.'
    });
  }

  openAddMode(): void {
    this.isEditMode = false;
    this.currentSupplier = this.resetForm();
  }

  openEditMode(s: Supplier): void {
    this.isEditMode = true;
    this.currentSupplier = { ...s };
  }

  saveSupplier(): void {
    if (this.isEditMode && this.currentSupplier.id) {
      this.supplierService.update(this.currentSupplier.id, this.currentSupplier).subscribe({
        next: () => {
          this.feedbackMessage = 'Supplier details updated successfully.';
          this.refreshSuppliers();
        }
      });
    } else {
      this.supplierService.add(this.currentSupplier).subscribe({
        next: () => {
          this.feedbackMessage = 'New supplier registered successfully.';
          this.refreshSuppliers();
        }
      });
    }
  }

  deleteSupplier(id: number | undefined): void {
    if (!id || !confirm('Are you sure you want to remove this supplier?')) return;
    this.supplierService.delete(id).subscribe({
      next: () => {
        this.feedbackMessage = 'Supplier removed safely.';
        this.refreshSuppliers();
      }
    });
  }

  private resetForm(): Supplier {
    return { name: '', contact: '', email: '', address: '' };
  }
}