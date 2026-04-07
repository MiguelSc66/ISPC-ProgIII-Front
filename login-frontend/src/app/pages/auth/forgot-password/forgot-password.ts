import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css', '../../login/login.css'],
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly notify = inject(NotificationService);

  forgotForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
  });

  loading = false;

  onSubmit(): void {
    if (this.forgotForm.valid) {
      this.loading = true;
      const email = this.forgotForm.value.email;
      this.authService.passwordResetRequest(email).subscribe({
        next: (response: any) => {
          if (response) {
            this.notify.success('Código enviado. Por favor revisá tu correo.');
            this.router.navigate(['/verify-otp'], { queryParams: { email } });
          } else {
            this.notify.error('No se pudo enviar el código. Verifique el correo.');
            this.loading = false;
          }
        },
        error: () => {
          this.notify.error('Error al solicitar la recuperación');
          this.loading = false;
        },
      });
    } else {
      this.forgotForm.markAllAsTouched();
    }
  }
}
