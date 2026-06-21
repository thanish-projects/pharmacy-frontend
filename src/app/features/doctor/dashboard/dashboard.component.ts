import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { OrderService } from '../../../core/services/order.service';

@Component({
  selector: 'app-doctor-dashboard',
  templateUrl: './dashboard.component.html',
  standalone: false
})
export class DoctorDashboardComponent implements OnInit {
  doctorEmail: string = '';
  totalOrdersCount: number = 0;
  pendingOrdersCount: number = 0;
  successMessage: string = '';

  constructor(private auth: AuthService, private orderService: OrderService) {}

  ngOnInit(): void {
    this.doctorEmail = this.auth.getEmail();
    this.loadOrderSummary();
  }

  loadOrderSummary(): void {
    this.orderService.getByDoctor(this.doctorEmail).subscribe({
      next: (orders) => {
        this.totalOrdersCount = orders.length;
        this.pendingOrdersCount = orders.filter(o => o.status === 'PENDING').length;
      },
      error: () => console.error('Could not load summary data.')
    });
  }
}