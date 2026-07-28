import { Component, signal, WritableSignal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signal-basic',
  imports: [FormsModule],
  templateUrl: './signal-basic.html',
  styleUrl: './signal-basic.css',
})
export class SignalBasic {
  name: string = 'John Doe';

  updateName(newName: string) {
    this.name = newName;
  }

  mobileNumber = signal('123-456-7890');

  updateMobileNumber(newNumber: string) {
    this.mobileNumber.set(newNumber);
  }

  counter: WritableSignal<number> = signal(0);

  incrementCounter() {
    this.counter.update((value) => value + 1);
  }

  decrementCounter() {
    this.counter.update((value) => value - 1);
  }

  cityList: WritableSignal<string[]> = signal(['New York', 'Los Angeles', 'Chicago']);

  addCity(newCity: string) {
    this.cityList.update((cities) => [...cities, newCity]);
  }

  constructor() {
    setTimeout(() => {
      this.name = 'Laureen Smith';
      console.log('Changed name:', this.name);
      // this.mobileNumber.set('555-666-7777');
      // this.counter.set(100);
    }, 50);
    console.log('Initial name:', this.name);
    console.log('Initial mobile number:', this.mobileNumber());
    console.log('Initial counter value:', this.counter());
    console.log('Initial city list:', this.cityList());
  }
}
