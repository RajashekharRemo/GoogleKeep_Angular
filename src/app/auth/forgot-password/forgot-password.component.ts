import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from 'src/Services/Api/api.service';

export interface ValidateForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  newPassword: string;
  confirmPassword: string;
  userId: string;
}

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  ngOnInit(): void {
  }

  public forgotPasswordRequest = {
    email: '',
    newPassword: '',
    confirmPassword: '',
    userId: '',
  };

  public isUserValidated = false;
  public isProcessing = false;
  public errorMessage = '';
  public successMessage = '';

  constructor(
    private readonly apiService: ApiService,
    private readonly router: Router
  ) { }

  /**
   * Validates whether the supplied email exists.
   */
  public async validateEmailAsync(): Promise<void> {

    try {

      this.clearMessages();

      this.isProcessing = true;

      //ValidateForgotPasswordEmail
      const response = await this.apiService.callApiAsync('POST', 'Auth/check-email',
        {
          email: this.forgotPasswordRequest.email
        }
      );

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }

      this.forgotPasswordRequest.userId = response.content.userId;
      console.log("forgotPasswordRequest", this.forgotPasswordRequest);
      this.isUserValidated = true;
    }
    finally {
      this.isProcessing = false;
    }
  }

  /**
   * Resets the user's password.
   */
  public async resetPasswordAsync(): Promise<void> {

    try {

      this.clearMessages();

      if (
        this.forgotPasswordRequest.newPassword !==
        this.forgotPasswordRequest.confirmPassword
      ) {
        this.errorMessage = 'New Password and Confirm Password must match.';
        return;
      }

      this.isProcessing = true;

      const response = await this.apiService.callApiAsync('POST', 'Auth/reset-password', this.forgotPasswordRequest);

      if (!response.isSuccessStatusCode) {
        this.errorMessage = response.message;
        return;
      }

      this.successMessage = response.message; 

      this.forgotPasswordRequest = {
        email: '',
        newPassword: '',
        confirmPassword: '',
        userId: '',
      };

      this.isUserValidated = false;
      this.router.navigate(['/']);

    }
    finally {
      this.isProcessing = false;
    }
  }

  private clearMessages(): void {
    this.errorMessage = '';
    this.successMessage = '';
  }

   public navigateToLogin(): void {
    this.router.navigate(['/']);
  }


}
