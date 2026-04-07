import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { NotificationService } from '../../../services/notification.service';

@Component({
  selector: 'app-verify-otp',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './verify-otp.html',
  styleUrls: ['./verify-otp.css', '../../login/login.css'],
})
export class VerifyOTPComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly notify = inject(NotificationService);

  verifyForm: FormGroup = this.fb.group({
    code: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
  });

  loading = false;
  email = '';

  ngOnInit(): void {
    this.email = this.route.snapshot.queryParamMap.get('email') || '';
    if (!this.email) {
      this.router.navigate(['/forgot-password']);
    }
  }

  onSubmit(): void {
    if (this.verifyForm.valid) {
      this.loading = true;
      const code = this.verifyForm.value.code;
      this.authService.verifyOTP(this.email, code).subscribe({
        next: (response: any) => {
          if (response) {
            this.notify.success('Código verificado con éxito');
            this.router.navigate(['/reset-password'], { queryParams: { email: this.email, code } });
          } else {
            this.notify.error('Código inválido o expirado');
            this.loading = false;
          }
        },
        error: () => {
          this.notify.error('Ocurrió un error al verificar el código');
          this.loading = false;
        },
      });
    } else {
      this.verifyForm.markAllAsTouched();
    }
  }
}
