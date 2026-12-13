import { Component, OnInit, PLATFORM_ID, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

const EMAIL_SERVICE_ID = 'contact_service';
const EMAIL_TEMPLATE_ID = 'contact_form';
const EMAIL_PUBLIC_KEY = 'phqrbmc6BVEelXIBC';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';

export interface EmailJsGlobal {
  init(options: { publicKey: string }): void;
  send(serviceId: string, templateId: string, params: Record<string, unknown>): Promise<{ status: number; text: string }>;
}

declare global {
  interface Window {
    emailjs?: EmailJsGlobal;
  }
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent implements OnInit {
  form!: FormGroup;
  state = signal<SubmitState>('idle');

  private readonly fb = new FormBuilder();
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  ngOnInit(): void {
    this.form = this.fb.group({
      from_name: ['', [Validators.required]],
      user_email: ['', [Validators.required, Validators.email]],
      user_phone: [''],
      message: ['', [Validators.required]],
    });

    // No window during build-time pre-rendering.
    if (this.isBrowser) {
      window.emailjs?.init({ publicKey: EMAIL_PUBLIC_KEY });
    }
  }

  get from_name(): FormControl {
    return this.form.get('from_name') as FormControl;
  }
  get user_email(): FormControl {
    return this.form.get('user_email') as FormControl;
  }
  get user_phone(): FormControl {
    return this.form.get('user_phone') as FormControl;
  }
  get message(): FormControl {
    return this.form.get('message') as FormControl;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.state.set('sending');
    window.emailjs
      ?.send(EMAIL_SERVICE_ID, EMAIL_TEMPLATE_ID, { ...this.form.value })
      .then(
        () => {
          this.state.set('success');
          this.form.reset();
        },
        () => {
          this.state.set('error');
        }
      );
  }
}
