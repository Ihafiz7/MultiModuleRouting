import { Component } from '@angular/core';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.scss']
})
export class StudentDetailsComponent {
  students: any[] = [
    { id: 1, name: 'Alice Johnson', age: 20, grade: 'A' },
    { id: 2, name: 'Bob Smith', age: 22, grade: 'B+' },
    { id: 3, name: 'Charlie Brown', age: 21, grade: 'A-' },
    { id: 4, name: 'Diana Prince', age: 23, grade: 'B' }
  ];
}
