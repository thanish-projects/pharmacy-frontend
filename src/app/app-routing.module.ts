import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

import { AdminDashboardComponent } from './features/admin/dashboard/dashboard.component';
import { AdminDrugsComponent } from './features/admin/drugs/drugs.component';
import { AdminSuppliersComponent } from './features/admin/suppliers/suppliers.component';
import { AdminOrdersComponent } from './features/admin/orders/orders.component';
import { AdminReportsComponent } from './features/admin/reports/reports.component';

import { DoctorDashboardComponent } from './features/doctor/dashboard/dashboard.component';
import { DoctorDrugsComponent } from './features/doctor/drugs/drugs.component';
import { DoctorOrdersComponent } from './features/doctor/orders/orders.component';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  {
    path: 'admin', canActivate: [AuthGuard, RoleGuard], data: { role: 'ADMIN' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'drugs', component: AdminDrugsComponent },
      { path: 'suppliers', component: AdminSuppliersComponent },
      { path: 'orders', component: AdminOrdersComponent },
      { path: 'reports', component: AdminReportsComponent }
    ]
  },
  {
    path: 'doctor', canActivate: [AuthGuard, RoleGuard], data: { role: 'DOCTOR' },
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DoctorDashboardComponent },
      { path: 'drugs', component: DoctorDrugsComponent },
      { path: 'orders', component: DoctorOrdersComponent }
    ]
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({ imports: [RouterModule.forRoot(routes)], exports: [RouterModule] })
export class AppRoutingModule {}