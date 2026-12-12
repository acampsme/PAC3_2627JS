import { Component } from '@angular/core';
import { BaseFormControlComponent } from './base-form-control.component';

@Component({
  selector: 'app-text-input',
  template: `
    <mat-form-field appearance="outline">
      <mat-label>{{ label }}</mat-label>
      <input matInput type="text" [formControl]="control" />
      <mat-error *ngFor="let error of errors" [hidden]="!showErrors">
        {{ errorMessages[error.key] || 'Invalid value' }}
      </mat-error>
    </mat-form-field>
  `,
})
export class TextInputComponent extends BaseFormControlComponent {}
