import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}
  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expected = route.data['role'] as string;
    const role = this.auth.getRole().toUpperCase().replace('ROLE_', '');
    if (role === expected) return true;
    this.router.navigate(['/login']);
    return false;
  }
}