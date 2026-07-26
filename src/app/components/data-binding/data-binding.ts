import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.css',
})
export class DataBinding {
  isProductActive: boolean = true;
  backgroundColor: string = 'red';
  productName: string = 'Mobile';
  productPrice: number = 1000;
  unit: string = 'Each';
  maxAllowedCharacters: number = 5;
  src: string = 'https://picsum.photos/id/237/100/100';

  onMouseLeave() {
    this.backgroundColor = 'red';
  }
  onMouseEnter() {
    this.backgroundColor = 'green';
  }
  showWelcome(): void {
    alert('Welcome to Angular!');
  }

  onDropdownChange(): void {
    alert(`Dropdown value changed`);
  }
}
