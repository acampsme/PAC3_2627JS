import { Injectable, signal } from '@angular/core';

export type NotificationType = 'success' | 'error' | 'info';

export interface AppNotification {
  message: string;
  type: NotificationType;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notification = signal<AppNotification | null>(null);
  private timeout: ReturnType<typeof setTimeout> | null = null;

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error');
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  dismiss(): void {
    if (this.timeout) {
      clearTimeout(this.timeout);
      this.timeout = null;
    }
    this.notification.set(null);
  }

  private show(message: string, type: NotificationType): void {
    if (this.timeout) {
      clearTimeout(this.timeout);
    }
    this.notification.set({ message, type });
    this.timeout = setTimeout(() => this.dismiss(), 3500);
  }
}
