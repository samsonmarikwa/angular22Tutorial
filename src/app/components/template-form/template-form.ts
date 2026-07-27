import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-template-form',
  imports: [FormsModule, JsonPipe],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
  companyObj: any = {
    companyId: 0,
    companyName: '',
    pinCode: '',
    address: {
      addressLine1: '',
      addressLine2: '',
      city: '',
    },
    phone: '',
  };

  onPinChange() {
    console.log('Pin code changed:', this.companyObj.pinCode);
  }

  onSaveCompany(companyForm: NgForm) {
    if (companyForm.valid) {
      const formData = this.companyObj;
      console.log('Form Data:', formData);
      alert('Company saved successfully!');
    } else {
      alert('Please fill out the form correctly.');
    }
  }

  resetForm(companyForm: NgForm) {
    companyForm.resetForm();
  }
}
