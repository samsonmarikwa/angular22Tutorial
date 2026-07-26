import { Component } from '@angular/core';

@Component({
  selector: 'app-variables',
  imports: [],
  templateUrl: './variables.html',
  styleUrls: ['./variables.css'],
})
export class Variables {
  studentName: string = 'John Doe';
  rollNo: number = 12345;
  isActive: boolean = true;
  currentDate: Date = new Date();

  teacherName = 'Jane Smith';
  cityList: string[] = [];
  stateList: string[] = ['California', 'Texas', 'New York', 'Florida'];

  student = {
    name: 'Alice Johnson',
    rollNo: 67890,
    isActive: false,
    subjects: ['Math', 'Science', 'History'],
  };

  studentList = [
    { name: 'Bob Smith', rollNo: 11111, isActive: true },
    { name: 'Charlie Brown', rollNo: 22222, isActive: false },
    { name: 'David Johnson', rollNo: 33333, isActive: true },
  ];

  employee: any = 'Samuel Green';

  constructor() {
    this.employee = 12345;
    this.employee = true;
    this.employee = { name: 'Emily White', position: 'Manager' };

    this.cityList = ['Los Angeles', 'San Francisco', 'Houston', 'Miami'];
    this.rollNo = 12345;
    console.log('Variables component initialized');
    console.log('Student Name:', this.studentName);
    console.log('Is Active:', this.isActive);
    console.log('Current Date:', this.currentDate);
    console.log('States:', this.stateList);
    console.log('Student Object:', this.student);
    console.log('Student List:', this.studentList);
  }
}
