import { Component, OnInit } from '@angular/core';
import { DrugService } from '../../../core/services/drug.service';
import { OrderService } from '../../../core/services/order.service';
import { SupplierService } from '../../../core/services/supplier.service';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: false
})
export class AdminDashboardComponent implements OnInit {
  totalDrugs: number = 0;
  totalSuppliers: number = 0;
  pendingOrders: number = 0;

  constructor(
    private drugService: DrugService,
    private supplierService: SupplierService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.loadDashboardMetrics();
  }

  loadDashboardMetrics(): void {
    this.drugService.getAll().subscribe({
      next: (res) => this.totalDrugs = res.length,
      error: (err) => console.error(err)
    });

    this.supplierService.getAll().subscribe({
      next: (res) => this.totalSuppliers = res.length,
      error: (err) => console.error(err)
    });

    this.orderService.getAll().subscribe({
      next: (res) => this.pendingOrders = res.filter(o => o.status === 'PENDING').length,
      error: (err) => console.error(err)
    });
  }
}