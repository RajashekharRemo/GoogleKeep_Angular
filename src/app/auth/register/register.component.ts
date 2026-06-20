import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from 'src/Services/Api/api.service';


export interface RegisterUserRequest {
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  password: string;
  confirmPassword: string;
}
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  constructor(private apiService: ApiService, private readonly router: Router) { }

  ngOnInit(): void {
  }

  public isSubmitting = false;

  public registerUserRequest: RegisterUserRequest = {
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    password: '',
    confirmPassword: ''
  };

  public async onSubmitAsync(form: NgForm): Promise<void> {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    try {
      this.isSubmitting = true;

      const email = this.registerUserRequest.email;
      const username = email.substring(0, email.indexOf('@'));
      this.registerUserRequest.userName = username;

      console.log("registerUserRequest", this.registerUserRequest);
      
      const response = await this.apiService.callApiAsync('POST', 'Auth/register', this.registerUserRequest);

      if (response.isSuccessStatusCode) {
        console.log(response.content);
        form.resetForm();
        // redirect to login page
      } else {
        alert(response.message);
      }

    } catch (error) {
      console.error('Registration failed', error);
    } finally {
      this.isSubmitting = false;
    }
  }


  public navigateToLogin(): void {
    this.router.navigate(['/']);
  }

}
