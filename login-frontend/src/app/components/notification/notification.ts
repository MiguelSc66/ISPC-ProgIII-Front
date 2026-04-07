import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="notification-container">
      <div
        *ngFor="let note of notifications$ | async"
        class="notification"
        [ngClass]="'notification--' + note.type"
      >
        <span class="notification__message">{{ note.message }}</span>
        <button class="notification__close" (click)="remove(note.id)">&times;</button>
      </div>
    </div>
  `,
  styleUrls: ['./notification.css'],
})
export class NotificationComponent {
  private notificationService = inject(NotificationService);
  notifications$ = this.notificationService.notifications$;

  remove(id: number): void {
    this.notificationService.remove(id);
  }
}
