import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../../core/services/order.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-admin-orders',
  templateUrl: './orders.component.html',
  standalone: false
})
export class AdminOrdersComponent implements OnInit {
  orders: Order[] = [];
  feedbackMessage: string = '';

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.loadAllOrders();
  }

  loadAllOrders(): void {
    this.orderService.getAll().subscribe({
      next: (res) => this.orders = res.sort((a, b) => (b.id || 0) - (a.id || 0)),
      error: () => this.feedbackMessage = 'Failed to load system-wide order history.'
    });
  }

  verifyOrder(id: number | undefined): void {
    if (!id) return;
    this.orderService.verify(id).subscribe({
      next: () => {
        this.feedbackMessage = `Order #${id} has been verified successfully.`;
        this.loadAllOrders();
      }
    });
  }

  pickupOrder(id: number | undefined): void {
    if (!id) return;
    this.orderService.pickup(id).subscribe({
      next: () => {
        this.feedbackMessage = `Order #${id} marked as picked up and completed.`;
        this.loadAllOrders();
      }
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