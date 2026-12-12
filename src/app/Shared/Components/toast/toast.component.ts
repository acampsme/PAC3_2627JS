import { Component } from '@angular/core';
import { NotificationService } from '../../Services/notification.service';

@Component({
  selector: 'app-toast',
  templateUrl: './toast.component.html',
  styleUrls: ['./toast.component.scss'],
})
export class ToastComponent {
  constructor(public notifications: NotificationService) {}
}
