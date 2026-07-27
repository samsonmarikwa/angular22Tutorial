import { Component } from '@angular/core';
import { NgClass, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directive-exp',
  imports: [NgClass, FormsModule, NgStyle],
  templateUrl: './directive-exp.html',
  styleUrl: './directive-exp.css',
})
export class DirectiveExp {
  divClassName: string = '';
  isChecked: boolean = false;
  num1: string = '';
  inputColor: string = 'black';
  shape: string = '';
  div4Style: any = {};

  changeShape(shape: string): void {
    debugger;
    if (shape === 'circle') {
      this.div4Style = {
        'border-radius': '50%',
        'background-color': this.inputColor,
        height: '100px',
        width: '100px',
      };
    } else {
      this.div4Style = {
        'background-color': this.inputColor,
        height: '100px',
        width: '100px',
      };
    }
  }

  addDiv1Class(className: string): void {
    this.divClassName = className;
  }
}
