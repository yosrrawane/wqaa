import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class AuthorizationService {
  private apiUrl = '/api/auth';
  private tokenKey = 'auth_token';

  constructor(private http: HttpClient) {}

  login(login: string, password: string): Observable<any> {
    console.log('Sending login request to:', `${this.apiUrl}/login`);
    return this.http.post<any>(`${this.apiUrl}/login`, { login, password }).pipe(
      tap(response => {
        console.log('Login response:', response);
        if (response && response.token) {
          localStorage.setItem(this.tokenKey, response.token);
          console.log('Token saved to localStorage');
        } else {
          console.warn('No token in response');
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
