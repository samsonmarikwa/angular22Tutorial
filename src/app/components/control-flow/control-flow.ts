import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-control-flow',
  imports: [FormsModule],
  templateUrl: './control-flow.html',
  styleUrl: './control-flow.css',
})
export class ControlFlow {
  cityList: string[] = ['New York', 'Chicago', 'Houston', 'Phoenix'];
  city: string = '';
  students: { fname: string; lname: string; age: number }[] = [
    { fname: 'John', lname: 'Doe', age: 20 },
    { fname: 'Alice', lname: 'Smith', age: 22 },
    { fname: 'Bob', lname: 'Johnson', age: 19 },
  ];
  orderStatus: string = 'new';
  isOffer: boolean = false;
  isDivVisible: boolean = true;
  toggleDivVisibility() {
    this.isDivVisible = !this.isDivVisible;
  }
}
