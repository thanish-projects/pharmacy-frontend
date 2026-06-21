import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({ 
  selector: 'app-navbar', 
  templateUrl: './navbar.component.html',
  standalone: false
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
  isAdmin() { return this.auth.getRole().toUpperCase().includes('ADMIN'); }
  logout() { this.auth.logout(); }
}