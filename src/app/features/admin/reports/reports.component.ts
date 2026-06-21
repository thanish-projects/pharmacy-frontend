import { Component, OnInit } from '@angular/core';
import { ReportService } from '../../../core/services/report.service';
import { Order } from '../../../core/models/order.model';

@Component({
  selector: 'app-admin-reports',
  templateUrl: './reports.component.html',
  standalone: false
})
export class AdminReportsComponent implements OnInit {
  salesOrders: Order[] = [];
  revenueAmount: number = 0;
  errorMessage: string = '';

  constructor(private reportService: ReportService) {}

  ngOnInit(): void {
    this.extractReportSummary();
  }

  extractReportSummary(): void {
    this.reportService.getSalesReport().subscribe({
      next: (data) => {
        this.salesOrders = data.orders || [];
        this.revenueAmount = data.totalRevenue || 0;
      },
      error: () => this.errorMessage = 'Unable to load report.'
    });
  }

  triggerCSVDownload(): void {
    this.reportService.downloadCSV().subscribe({
      next: (blobData) => {
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blobData);
        link.download = `Pharmacy_Sales_Audit_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
      },
      error: () => alert('Failed to download CSV.')
    });
  }

  triggerPDFDownload(): void {
    this.reportService.downloadPDF().subscribe({
      next: (blobData) => {
        const link = document.createElement('a');
        link.href = window.URL.createObjectURL(blobData);
        link.download = `Pharmacy_Sales_Report_${new Date().toISOString().split('T')[0]}.pdf`;
        link.click();
      },
      error: () => alert('Failed to download PDF.')
    });
  }
}