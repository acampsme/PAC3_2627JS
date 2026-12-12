import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';
import { DateInputComponent } from './Components/form-controls/date-input.component';
import { EmailInputComponent } from './Components/form-controls/email-input.component';
import { PasswordInputComponent } from './Components/form-controls/password-input.component';
import { TextInputComponent } from './Components/form-controls/text-input.component';
import { LoadingOverlayComponent } from './Components/loading-overlay/loading-overlay.component';
import { NavigationComponent } from './Components/navigation/navigation.component';
import { PostCardComponent } from './Components/post-card/post-card.component';
import { ToastComponent } from './Components/toast/toast.component';
import { FormatDatePipe } from './Pipes/format-date.pipe';

const materialModules = [
  MatButtonModule,
  MatCardModule,
  MatFormFieldModule,
  MatInputModule,
  MatProgressSpinnerModule,
  MatSelectModule,
  MatTableModule,
  MatToolbarModule,
];

@NgModule({
  declarations: [
    DateInputComponent,
    EmailInputComponent,
    FormatDatePipe,
    LoadingOverlayComponent,
    NavigationComponent,
    PasswordInputComponent,
    PostCardComponent,
    TextInputComponent,
    ToastComponent,
  ],
  imports: [CommonModule, ReactiveFormsModule, RouterModule, ...materialModules],
  exports: [
    ...materialModules,
    DateInputComponent,
    EmailInputComponent,
    FormatDatePipe,
    LoadingOverlayComponent,
    NavigationComponent,
    PasswordInputComponent,
    PostCardComponent,
    TextInputComponent,
    ToastComponent,
  ],
})
export class SharedModule {}
