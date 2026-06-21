import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { AuthService } from '../../../core/services/auth.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-doctor-orders',
  templateUrl: './orders.component.html',
  standalone: false
})
export class DoctorOrdersComponent implements OnInit {
  orders: Order[] = [];
  errorMessage: string = '';

  constructor(private orderService: OrderService, private auth: AuthService) {}

  ngOnInit(): void {
    this.loadMyOrders();
  }

  loadMyOrders(): void {
    const email = this.auth.getEmail();
    this.orderService.getByDoctor(email).subscribe({
      next: (data) => {
        // Sort orders to show newest or highest ID first
        this.orders = data.sort((a, b) => (b.id || 0) - (a.id || 0));
      },
      error: () => this.errorMessage = 'Failed to load your prescription order history.'
    });
  }

  getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'PENDING': return 'bg-warning text-dark';
      case 'VERIFIED': return 'bg-info text-dark';
      case 'PICKED_UP': return 'bg-success';
      default: return 'bg-secondary';
    }
  }
}