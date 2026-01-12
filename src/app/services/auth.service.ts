import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private router = inject(Router);

  logout(): void {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}
