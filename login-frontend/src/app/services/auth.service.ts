import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, of, tap } from 'rxjs';

import { AuthResponse, User } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:8000/api';

  constructor(private http: HttpClient) {}

  isAuthenticated(): boolean {
    return !!localStorage.getItem('access');
  }

  getCurrentUser(): User | null {
    const usuario = localStorage.getItem('usuario');
    if (usuario) {
      try {
        return JSON.parse(usuario) as User;
      } catch {
        return null;
      }
    }
    return null;
  }

  logout(): void {
    localStorage.removeItem('access');
    localStorage.removeItem('refresh');
    localStorage.removeItem('usuario');
  }

  login(username: string, password: string): Observable<AuthResponse | undefined> {
    const url = `${this.apiUrl}/login/`;
    return this.http.post<AuthResponse>(url, { username, password }).pipe(
      tap((res) => this.persistSession(res)),
      catchError(this.handleError<AuthResponse | undefined>('login')),
    );
  }

  register(
    username: string,
    email: string,
    password: string,
  ): Observable<AuthResponse | undefined> {
    const url = `${this.apiUrl}/register/`;
    return this.http.post<AuthResponse>(url, { username, email, password }).pipe(
      tap((res) => this.persistSession(res)),
      catchError(this.handleError<AuthResponse | undefined>('register')),
    );
  }

  private persistSession(res: AuthResponse): void {
    localStorage.setItem('access', res.access);
    localStorage.setItem('refresh', res.refresh);
    localStorage.setItem('usuario', JSON.stringify(res.user));
  }

  passwordResetRequest(email: string): Observable<any> {
    const url = `${this.apiUrl}/password-reset-request/`;
    return this.http.post(url, { email }).pipe(catchError(this.handleError('passwordResetRequest')));
  }

  verifyOTP(email: string, code: string): Observable<any> {
    const url = `${this.apiUrl}/otp-verify/`;
    return this.http.post(url, { email, code }).pipe(catchError(this.handleError('verifyOTP')));
  }

  passwordResetConfirm(email: string, code: string, password: string): Observable<any> {
    const url = `${this.apiUrl}/password-reset-confirm/`;
    return this.http
      .post(url, { email, code, new_password: password })
      .pipe(catchError(this.handleError('passwordResetConfirm')));
  }

  private handleError<T>(operation = 'operation', result?: T) {
    return (error: any): Observable<T> => {
      console.error(`${operation} failed:`, error);
      return of(result as T);
    };
  }
}
