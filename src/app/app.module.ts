import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';
import { AdminDrugsComponent } from './features/admin/drugs/drugs.component';
import { AdminSuppliersComponent } from './features/admin/suppliers/suppliers.component';
import { AdminOrdersComponent } from './features/admin/orders/orders.component';
import { AdminReportsComponent } from './features/admin/reports/reports.component';

import { DoctorDashboardComponent } from './features/doctor/dashboard/dashboard.component';
import { DoctorDrugsComponent } from './features/doctor/drugs/drugs.component';
import { DoctorOrdersComponent } from './features/doctor/orders/orders.component';

@NgModule({
  declarations: [
    AppComponent, LoginComponent, RegisterComponent, NavbarComponent,
    AdminDashboardComponent, AdminDrugsComponent, AdminSuppliersComponent,
    AdminOrdersComponent, AdminReportsComponent,
    DoctorDashboardComponent, DoctorDrugsComponent, DoctorOrdersComponent
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule, ReactiveFormsModule],
  providers: [{ provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }],
  bootstrap: [AppComponent]
})
export class AppModule {}