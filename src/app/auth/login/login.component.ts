import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from 'src/Services/Api/api.service';
import { AuthService } from 'src/Services/Auth/auth.service';

export interface LoginRequest {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  public isSubmitting = false;

  public loginRequest: LoginRequest = {
    email: '',
    password: ''
  };

  constructor(private apiService: ApiService, private authService: AuthService, private readonly router: Router) {

  }

  ngOnInit(): void {

  }

  public async onLoginAsync(form: NgForm): Promise<void> {

    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    try {
      this.isSubmitting = true;

      // TODO: Replace with API call
      console.log('Login Request:', this.loginRequest);


      const response = await this.apiService.callApiWithCredAsync('POST', 'Auth/loginuser', this.loginRequest);

      if (response.isSuccessStatusCode) {
        console.log(response.content);

        this.authService.setAuthState({
          userId: response.content.userId,
          email: response.content.email,
          accessToken: response.content.accessToken,
          expiresAt: response.content.accessTokenExpiresAtUtc
        });
        form.resetForm();
        // redirect to login page

        this.router.navigate(['/home']);

      } else {
        alert(response.message);
      }

      form.resetForm();

    } catch (error) {
      console.error('Login failed', error);

    } finally {
      this.isSubmitting = false;
    }
  }

  public navigateToRegister(): void {
    this.router.navigate(['/register']);
  }

  public navigateToForgotPassword(): void {
    this.router.navigate(['/forgot-password']);
  }

}
