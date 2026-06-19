import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from 'src/Services/Auth/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  canActivate(): boolean {

    const auth = this.authService.getAuthState();

    // no token at all
    if (!auth?.accessToken) {
      this.logoutAndRedirect();
      return false;
    }

    // token expired check
    if (this.authService.isTokenExpired()) {
      this.logoutAndRedirect();
      return false;
    }
    
    return false;
  }

  private logoutAndRedirect(): void {
    this.authService.logout(); // clear storage
    this.router.navigate(['/']);
  }

}