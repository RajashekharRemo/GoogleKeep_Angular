import { Injectable } from '@angular/core';
import { ApiService } from '../Api/api.service';
import { AuthState } from 'src/Models/Authentication/AuthState';

const AUTH_STORAGE_KEY = 'auth_state_v1';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private apiService: ApiService) { }
  public setAuthState(state: AuthState): void {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
  }

  public getAuthState(): AuthState | null {
    const data = localStorage.getItem(AUTH_STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  }

  public clearAuthState(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  public isTokenExpired(): boolean {
    const auth = this.getAuthState();

    if (!auth || !auth.expiresAt) {
      return true;
    }

    const expiryDate = new Date(auth.expiresAt).getTime();
    const now = new Date().getTime();

    return now >= expiryDate;
  }


  public async refreshTokenAsync(): Promise<string> {

    const response = await this.apiService.callApiWithCredAsync('POST', 'Auth/refreshtoken');

    if (!response.isSuccessStatusCode || !response.content) {
      this.logout();
      //throw new Error('Refresh token failed');
    }

    const auth = this.getAuthState();
    if (!auth) {
      return "";
    }
    const updatedAuth = {
      userId: auth.userId,
      email: auth.email,
      accessToken: response.content.accessToken,
      expiresAt: response.content.accessTokenExpiresAtUtc
    };

    this.setAuthState(updatedAuth);

    return response.content.accessToken;
  }

  public logout(): void {
    this.clearAuthState();
  }

}
