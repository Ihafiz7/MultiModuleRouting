import { Component } from '@angular/core';

@Component({
  selector: 'app-teachers-list',
  templateUrl: './teachers-list.component.html',
  styleUrls: ['./teachers-list.component.scss']
})
export class TeachersListComponent {
  teachers: any[] = [
    { id: 1, name: 'Mr. Anderson', subject: 'Mathematics', experience: 10 },
    { id: 2, name: 'Ms. Carter', subject: 'English', experience: 7 },
    { id: 3, name: 'Dr. Banner', subject: 'Physics', experience: 12 },
    { id: 4, name: 'Mrs. Stark', subject: 'Chemistry', experience: 9 }
  ];
}
