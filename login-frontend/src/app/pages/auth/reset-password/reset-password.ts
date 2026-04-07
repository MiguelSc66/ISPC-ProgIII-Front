import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.css', '../../login/login.css'],
})
export class ResetPasswordComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly notify = inject(NotificationService);

  resetForm: FormGroup = this.fb.group(
    {
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: this.passwordMatchValidator }
  );

  loading = false;
  email = '';
  code = '';

  ngOnInit(): void {
    this.email = this.route.snapshot.queryParamMap.get('email') || '';
    this.code = this.route.snapshot.queryParamMap.get('code') || '';
    if (!this.email || !this.code) {
      this.router.navigate(['/forgot-password']);
    }
  }

  passwordMatchValidator(g: FormGroup) {
    return g.get('password')?.value === g.get('confirmPassword')?.value ? null : { mismatch: true };
  }

  onSubmit(): void {
    if (this.resetForm.valid) {
      this.loading = true;
      const password = this.resetForm.value.password;
      this.authService.passwordResetConfirm(this.email, this.code, password).subscribe({
        next: (response: any) => {
          if (response) {
            this.notify.success('Contraseña restablecida con éxito');
            this.router.navigate(['/login']);
          } else {
            this.notify.error('Ocurrió un error al intentar cambiar la contraseña');
            this.loading = false;
          }
        },
        error: () => {
          this.notify.error('Error al procesar el cambio de contraseña');
          this.loading = false;
        },
      });
    } else {
      this.resetForm.markAllAsTouched();
    }
  }
}
