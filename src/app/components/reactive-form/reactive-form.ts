import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm {
  // Define a form using FormGroup and FormControl
  userForm: FormGroup = new FormGroup({
    userId: new FormControl(0),
    userName: new FormControl('', [Validators.required]),
    emailId: new FormControl('', [Validators.required, Validators.email]),
    fullName: new FormControl('', [Validators.required]),
    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
      Validators.pattern(
        /^(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]).*$/,
      ),
    ]),
  });

  // Inject FormBuilder service to create a form group
  formBuilder: FormBuilder = inject(FormBuilder);
  studentForm!: FormGroup;

  /*   constructor() {
  this.studentForm = this.formBuilder.group({
    userId: [0],
    userName: ['', [Validators.required]],
    emailId: ['', [Validators.required, Validators.email]],
  }); */

  // Initialize the form group using FormBuilder service via the constructor
  constructor(private fb: FormBuilder) {
    // Initialize the form group using FormBuilder
    this.studentForm = this.fb.group({
      userId: [0],
      userName: ['', [Validators.required]],
      emailId: ['', [Validators.required, Validators.email]],
      fullName: ['', [Validators.required]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(6),
          Validators.pattern(
            /^(?=.*[0-9])(?=.*[A-Z])(?=.*[a-z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]).*$/,
          ),
        ],
      ],
    });
  }

  saveUser() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      alert('Please fill all required fields correctly.');
      return;
    }
    const userData = this.userForm.value;
    if (confirm(`Are you sure you want to save the user data?`)) {
      console.log('User Data:', userData);
    }
  }
}
