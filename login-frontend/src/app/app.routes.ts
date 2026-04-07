import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Home } from './pages/home/home';
import { RegisterComponent } from './pages/register/register.component';
import { ForgotPasswordComponent } from './pages/auth/forgot-password/forgot-password';
import { VerifyOTPComponent } from './pages/auth/verify-otp/verify-otp';
import { ResetPasswordComponent } from './pages/auth/reset-password/reset-password';
import { authGuard } from './guards/auth.guard';
import { guestGuard } from './guards/guest.guard';

export const routes: Routes = [
  { path: '', component: Login, canActivate: [guestGuard] },
  { path: 'register', component: RegisterComponent, canActivate: [guestGuard] },
  { path: 'forgot-password', component: ForgotPasswordComponent, canActivate: [guestGuard] },
  { path: 'verify-otp', component: VerifyOTPComponent, canActivate: [guestGuard] },
  { path: 'reset-password', component: ResetPasswordComponent, canActivate: [guestGuard] },
  { path: 'home', component: Home, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
