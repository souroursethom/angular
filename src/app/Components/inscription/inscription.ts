import { Component, input } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-inscription',
  imports: [ReactiveFormsModule],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  x = input.required<string>();

  confirmForm = new FormGroup({
    Fn: new FormControl('', Validators.required),
    ln: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
  });
}