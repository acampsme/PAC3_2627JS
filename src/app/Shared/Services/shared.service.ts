import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { NotificationService } from './notification.service';

export interface ResponseError {
  statusCode: number;
  message: string;
  messageDetail: string;
  code: string;
  timestamp: string;
  path: string;
  method: string;
}

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  constructor(private notifications: NotificationService) {}

  async managementToast(
    _element: string,
    validRequest: boolean,
    error?: ResponseError
  ): Promise<void> {
    if (validRequest) {
      this.notifications.success('Form submitted successfully.');
    } else {
      const details = error?.messageDetail
        ? `. Message detail: ${error.messageDetail}`
        : '';
      this.notifications.error(
        `Error on form submitted. Message: ${error?.message}.${details} Status code: ${error?.statusCode}`
      );
    }
    await this.wait(2500);
  }

  errorLog(error: ResponseError): void {
    console.error('path:', error.path);
    console.error('timestamp:', error.timestamp);
    console.error('message:', error.message);
    console.error('messageDetail:', error.messageDetail);
    console.error('statusCode:', error.statusCode);
    this.notifications.error(error.message || 'The request failed.');
  }

  async wait(ms: number) {
    return new Promise((resolve) => {
      setTimeout(resolve, ms);
    });
  }

  handleError(error: HttpErrorResponse) {
    return throwError(error);
  }
}
