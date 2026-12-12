import { Directive, Input } from '@angular/core';
import { FormControl } from '@angular/forms';

export interface ControlError {
  key: string;
}

@Directive()
export abstract class BaseFormControlComponent {
  @Input() control!: FormControl;
  @Input() label = '';
  @Input() submitted = false;
  @Input() errorMessages: Record<string, string> = {};

  get errors(): ControlError[] {
    return Object.keys(this.control?.errors ?? {}).map((key) => ({ key }));
  }

  get showErrors(): boolean {
    return !!this.control?.invalid &&
      (!!this.control.touched || !!this.control.dirty || this.submitted);
  }
}
